import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { env } from '@/lib/env';
import { contactSchema, type ContactPayload } from '@/lib/contact-schema';
import { looksLikeBot } from '@/lib/bot-defense';
import { readConsentFromCookie } from '@/lib/analytics/consent';

// One line per value, so a crafted campaign tag cannot add lines to the email.
const oneLine = (value?: string) => (value ?? '').replace(/\s+/g, ' ').trim();

function sourceLines(source: ContactPayload['source']): string[] {
  if (!source) {
    return ['Not recorded (sent only when the visitor turns on analytics in the cookie banner).'];
  }
  const referrer = oneLine(source.referrer);
  const cameFrom =
    referrer === 'none'
      ? 'no referring site reported (typed address, bookmark, an app or email link, or a page that does not pass it on)'
      : referrer || '(not known)';
  const utm = oneLine(source.utm);
  const firstPage = oneLine(source.landingPage);
  return [
    `First page: ${firstPage === '/' ? '/ (home page)' : firstPage || '(not known)'}`,
    `Came from: ${cameFrom}`,
    // The tags are from the visitor's first tagged link, which can be weeks older than this visit.
    ...(utm ? [`Campaign tags (from the first tagged link, up to 30 days back): ${utm}`] : []),
  ];
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Silent bot drop (before validation + email send): fake-success 200 so bots
  // don't iterate or retry. See lib/bot-defense.ts for honeypot + time-trap details.
  if (looksLikeBot(body)) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // Name the boxes, so the visitor can fix them instead of giving up.
    const fields = Object.keys(parsed.error.flatten().fieldErrors).join(', ');
    return NextResponse.json(
      { error: `Please check: ${fields || 'the form'}`, details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!env.resend.apiKey) {
    return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
  }

  const { name, email, phone, service, eventDate, budget, message, source, city, page } = parsed.data;
  // Second consent check (the form does the first), read from the request's own cookie.
  const consent = readConsentFromCookie(request.headers.get('cookie') ?? '');
  const resend = new Resend(env.resend.apiKey);

  const { error } = await resend.emails.send({
    from: env.resend.fromEmail,
    to: env.resend.toEmail,
    replyTo: email,
    subject: `New inquiry: ${service} — ${name}`,
    text: [
      `New contact inquiry`,
      `---`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '(not provided)'}`,
      `Service: ${service}`,
      `Event date: ${eventDate || '(not provided)'}`,
      `Budget: ${budget || '(not provided)'}`,
      ...(city ? [`City: ${oneLine(city)}`] : []),
      ...(page ? [`Form on page: ${page}`] : []),
      ``,
      `Message:`,
      message,
      ``,
      `---`,
      `How they found the site`,
      ...sourceLines(consent.decided && consent.analytics ? source : undefined),
    ].join('\n'),
  });

  if (error) {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }

  // Server-side Meta Lead via CAPI (deduped against client-side Lead via event_id).
  if (
    env.analytics.enabled &&
    env.analytics.metaPixelId &&
    env.analytics.metaCapiAccessToken &&
    parsed.data.event_id
  ) {
    try {
      const { buildCapiPayload, postCapiEvent } = await import('@/lib/analytics/meta-capi');
      const ip =
        (request.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || '0.0.0.0';
      const ua = request.headers.get('user-agent') ?? '';
      const url = new URL(request.url);
      const sourceUrl = request.headers.get('referer') ?? `${url.origin}/contact`;

      const capiPayload = await buildCapiPayload({
        event_name: 'Lead',
        event_id: parsed.data.event_id,
        event_time: Math.floor(Date.now() / 1000),
        event_source_url: sourceUrl,
        custom_data: {
          value: env.analytics.leadValueUsd,
          currency: 'USD',
          content_name: parsed.data.service,
        },
        user_data: {
          em: parsed.data.email,
          ph: parsed.data.phone ?? '',
          fn: parsed.data.name.split(' ')[0] ?? '',
          ln: parsed.data.name.split(' ').slice(1).join(' '),
        },
        ip,
        ua,
      });

      await postCapiEvent({
        pixelId: env.analytics.metaPixelId,
        accessToken: env.analytics.metaCapiAccessToken,
        event: capiPayload,
        testEventCode: env.analytics.metaCapiTestCode || undefined,
      });
    } catch {
      /* never fail the contact submit because of analytics */
    }
  }

  return NextResponse.json({ ok: true });
}

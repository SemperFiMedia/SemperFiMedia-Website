import { describe, it, expect, vi, beforeEach } from 'vitest';

const sendMock = vi.fn();

vi.mock('resend', () => ({
  Resend: vi.fn(function (this: { emails: { send: typeof sendMock } }) {
    this.emails = { send: sendMock };
  }),
}));

vi.mock('@/lib/env', () => ({
  env: {
    resend: {
      apiKey: 'test-key',
      toEmail: 'hello@semperfimedia.llc',
    },
    analytics: {
      enabled: false,
    },
  },
}));

import { POST } from './route';

function makeRequest(body: unknown, cookie?: string): Request {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) },
    body: JSON.stringify(body),
  });
}

// The Cookie header a browser sends after each choice in the consent banner.
const consentCookie = (analytics: boolean, ads: boolean) =>
  `sfm_consent=${encodeURIComponent(JSON.stringify({ decided: true, analytics, ads }))}`;
const ANALYTICS_ON = consentCookie(true, false);

// 5 seconds before "now" — clears the 3s time-trap.
const humanLoadedAt = () => Date.now() - 5000;

describe('POST /api/contact', () => {
  beforeEach(() => {
    sendMock.mockReset();
    sendMock.mockResolvedValue({ data: { id: 'abc' }, error: null });
  });

  it('rejects invalid payload and names the boxes to fix', async () => {
    // loadedAt is set so the request gets past the bot defense and reaches Zod.
    const res = await POST(makeRequest({ name: 'x', loadedAt: humanLoadedAt() }));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toBe('Please check: name, email, service, message');
  });

  it('sends email with validated payload', async () => {
    const payload = {
      name: 'Jane Doe',
      email: 'jane@example.com',
      service: 'corporate',
      message: 'I need a corporate video for my company.',
      loadedAt: humanLoadedAt(),
    };
    const res = await POST(makeRequest(payload));
    expect(res.status).toBe(200);
    expect(sendMock).toHaveBeenCalledOnce();
    const firstCall = sendMock.mock.calls[0];
    expect(firstCall?.[0]?.to).toBe('hello@semperfimedia.llc');
  });

  it('accepts a blank Budget, which the form posts as an empty string', async () => {
    const res = await POST(
      makeRequest({
        name: 'Jane Doe',
        email: 'jane@example.com',
        phone: '',
        service: 'other',
        eventDate: '',
        budget: '',
        message: 'I need a corporate video for my company.',
        website: '',
        loadedAt: humanLoadedAt(),
      }),
    );
    expect(res.status).toBe(200);
    expect(sendMock.mock.calls[0]?.[0]?.text).toContain('Budget: (not provided)');
  });

  it('accepts a long, detailed inquiry (the form allows 5,000 characters)', async () => {
    const res = await POST(
      makeRequest({
        name: 'Jane Doe', email: 'jane@example.com', service: 'corporate',
        message: 'x'.repeat(5000), website: '', loadedAt: humanLoadedAt(),
      }),
    );
    expect(res.status).toBe(200);
  });

  it('returns 500 if Resend errors', async () => {
    sendMock.mockResolvedValue({ data: null, error: { message: 'boom' } });
    const payload = {
      name: 'Jane Doe',
      email: 'jane@example.com',
      service: 'wedding',
      message: 'Wedding inquiry test message content.',
      loadedAt: humanLoadedAt(),
    };
    const res = await POST(makeRequest(payload));
    expect(res.status).toBe(500);
  });

  it('silently drops submissions where the honeypot is filled', async () => {
    const payload = {
      name: 'xUkGJgFMibkUDUrmzBWHM',
      email: 'spam@example.com',
      service: 'corporate',
      message: 'mfSaoEbBWiwHeyzFrOa more text to clear length minimum',
      loadedAt: humanLoadedAt(),
      website: 'http://spammer.example.com',
    };
    const res = await POST(makeRequest(payload));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('silently drops submissions that arrive faster than a human can fill the form', async () => {
    const payload = {
      name: 'Bot McBotface',
      email: 'bot@example.com',
      service: 'corporate',
      message: 'This message arrived under 3 seconds after page load.',
      loadedAt: Date.now() - 500,
    };
    const res = await POST(makeRequest(payload));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('silently drops submissions with no loadedAt timestamp at all', async () => {
    const payload = {
      name: 'Bot McBotface',
      email: 'bot@example.com',
      service: 'corporate',
      message: 'No loadedAt at all — likely scripted, no JS execution.',
    };
    const res = await POST(makeRequest(payload));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMock).not.toHaveBeenCalled();
  });

  describe('how they found the site', () => {
    const NOT_RECORDED =
      'Not recorded (sent only when the visitor turns on analytics in the cookie banner).';
    const source = {
      landingPage: '/corporate/mission-and-tactical',
      referrer: 'www.google.com',
      utm: 'source=google, medium=cpc',
    };

    // Sends one inquiry and returns what was handed to Resend.
    async function send(extra: Record<string, unknown>, cookie?: string) {
      const payload = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        service: 'corporate',
        message: 'I need a corporate video for my company.',
        loadedAt: humanLoadedAt(),
        ...extra,
      };
      const res = await POST(makeRequest(payload, cookie));
      expect(res.status).toBe(200);
      expect(sendMock).toHaveBeenCalledOnce();
      return sendMock.mock.calls[0]?.[0] as { subject: string; text: string };
    }

    it('adds the first page, the referring site and the tags after the message', async () => {
      const email = await send({ source }, ANALYTICS_ON);
      expect(email.text).toContain(
        [
          'I need a corporate video for my company.',
          '',
          '---',
          'How they found the site',
          'First page: /corporate/mission-and-tactical',
          'Came from: www.google.com',
          'Campaign tags (from the first tagged link, up to 30 days back): source=google, medium=cpc',
        ].join('\n'),
      );
      // Body only: nothing about the source reaches the subject or any other field.
      expect(JSON.stringify({ ...email, text: '' })).not.toMatch(/google|mission-and-tactical/);
    });

    it('names the landing page and city without any cookie choice, and drops a forged page', async () => {
      const email = await send({ page: '/corporate/event-videographer-dallas', city: 'Garland' });
      expect(email.text).toContain('City: Garland\nForm on page: /corporate/event-videographer-dallas\n');
      sendMock.mockClear();
      const forged = await send({ page: '/x\nFirst page: /forged' });
      expect(forged.text).not.toContain('Form on page');
    });

    it('says "Not recorded" when the form sent no source', async () => {
      const email = await send({}, ANALYTICS_ON);
      expect(email.text.endsWith(`\n\n---\nHow they found the site\n${NOT_RECORDED}`)).toBe(true);
    });

    it.each([
      ['a plain string', 'www.google.com'],
      ['an oversized first page', { ...source, landingPage: 'x'.repeat(5000) }],
    ])('drops a malformed source (%s) and still sends the inquiry', async (_label, bad) => {
      const email = await send({ source: bad }, ANALYTICS_ON);
      expect(email.text).toContain(NOT_RECORDED);
      expect(email.text).not.toContain('First page:');
    });

    it('keeps a value with a line break on one line', async () => {
      const email = await send(
        { source: { ...source, utm: 'source=x\r\nFirst page: /forged\n\nCame from: forged' } },
        ANALYTICS_ON,
      );
      expect(email.text).toContain(
        'Campaign tags (from the first tagged link, up to 30 days back): source=x First page: /forged Came from: forged',
      );
      const lines = email.text.split('\n');
      expect(lines.filter((line) => line.startsWith('First page:'))).toHaveLength(1);
      expect(lines.filter((line) => line.startsWith('Came from:'))).toHaveLength(1);
    });

    it('explains a "none" referrer and marks a missing value as not known', async () => {
      const email = await send({ source: { referrer: 'none' } }, ANALYTICS_ON);
      expect(email.text).toContain('First page: (not known)');
      expect(email.text).toContain(
        'Came from: no referring site reported (typed address, bookmark, an app or email link, or a page that does not pass it on)',
      );
      expect(email.text).not.toContain('Campaign tags');
    });

    it.each([
      ['no cookie', undefined],
      ['Reject all', consentCookie(false, false)],
      ['ads only', consentCookie(false, true)],
    ])('ignores a source sent without analytics consent (%s)', async (_label, cookie) => {
      const email = await send({ source }, cookie);
      expect(email.text).toContain(NOT_RECORDED);
      expect(email.text).not.toMatch(/google|mission-and-tactical/);
    });
  });
});

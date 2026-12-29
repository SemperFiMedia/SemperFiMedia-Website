import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { BreadcrumbJsonLd, ServiceJsonLd, VideoJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { FieldNotes } from '@/components/blog/field-notes';
import { CinematicVideo } from '@/components/media/cinematic-video';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { LeadFormSection } from '@/components/contact/lead-form-section';
import { getAllTestimonials, getCaseStudiesInCategories } from '@/sanity/queries';
import { urlForImage } from '@/sanity/image';
import { BOOKING_FAQ, REVIEW_FAQ, SHOOT_HOURS_FAQ, TRAVEL_FAQ, corporateCostFaq } from '@/lib/event-faqs';
import { CORPORATE_TIERS, corporateStartingPrice, formatPrice } from '@/lib/corporate';
import { SESSION_CAPTURE_BASE_HOURS, SESSION_CAPTURE_PRICE } from '@/lib/session-capture';
import { travelIncludedList } from '@/lib/service-area';

const PATH = '/corporate/event-videographer-dallas';

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: { absolute: 'Event Videographer in Dallas | Semper Fi Media' },
  description: `Dallas event videographer for conventions, galas, quinceañeras, birthdays, DJ nights and military balls. Published prices from ${formatPrice(corporateStartingPrice())}. Marine-led crew.`,
};

const HERO_SLUG = '2026-texas-haunters-convention';
const MORE_WORK = [
  'otaku-odyssey-2026',
  'michael-50th-birthday-recap',
  'benita-quincean-os',
  'leonor-cerda-s-60th-birthday',
];

const EVENT_TYPES = [
  { href: '/corporate/conventions', title: 'Conventions, conferences and trade shows', body: 'Recap reels, show-floor coverage, panels and booth videos.' },
  { href: '/corporate/galas-and-fundraisers', title: 'Galas and fundraisers', body: 'The speeches, the awards and the room, cut so you can use it to promote next year.' },
  { href: '/corporate/quinceaneras', title: 'Quinceañeras', body: 'From the Mass to the last dance, filmed like a wedding.' },
  { href: '/corporate/birthday-parties', title: 'Birthday parties', body: 'Milestone birthdays: the entrance, the toasts, the dance floor.' },
  { href: '/corporate/dj-events', title: 'DJ sets and live music', body: 'Club nights, pool parties and concerts, with vertical clips for the next flyer.' },
  { href: '/corporate/marine-corps-ball', title: 'Marine Corps Balls', body: 'The ceremony, the cake and the traditions, filmed by a Marine.' },
  { href: '/session-capture', title: 'Keynotes and conference sessions', body: `One talk or panel, recorded in full. ${formatPrice(SESSION_CAPTURE_PRICE)} flat for up to ${SESSION_CAPTURE_BASE_HOURS} hours on site.` },
  { href: '/weddings', title: 'Weddings', body: 'Wedding films have their own packages and prices.' },
];

const FAQS = [
  corporateCostFaq('an event videographer in Dallas'),
  SHOOT_HOURS_FAQ,
  REVIEW_FAQ,
  {
    q: 'Can we get vertical clips for Instagram and TikTok?',
    a: 'Yes. Social cutdowns are included with Brand Film, and vertical reels can be added to any other job at the published reel prices.',
  },
  TRAVEL_FAQ,
  BOOKING_FAQ,
];

export default async function EventVideographerDallasPage() {
  const [work, testimonials] = await Promise.all([
    getCaseStudiesInCategories(['convention', 'birthday', 'quinceanera']),
    getAllTestimonials(),
  ]);
  const bySlug = (slug: string) => work.find((w) => w.slug.current === slug);
  const hero = bySlug(HERO_SLUG);
  const heroPoster = hero?.poster ? urlForImage(hero.poster)?.width(1600).height(900).url() : undefined;
  const more = MORE_WORK.flatMap((slug) => bySlug(slug) ?? []);
  // Sabrina hired us for her husband's 50th: the one Google review from an event client.
  const review = testimonials.find((t) => t.source === 'Google' && t.author === 'Sabrina Weddles');

  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Event Videographer in Dallas"
        serviceType="Event videography"
        description="Event videography in Dallas–Fort Worth: conventions, galas, quinceañeras, birthday parties, DJ nights, Marine Corps Balls and conference sessions."
        url={`https://semperfimedia.llc${PATH}`}
        offers={CORPORATE_TIERS.map((t) => ({
          name: t.name,
          description: t.includes.join(', '),
          price: String(t.price),
        }))}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Corporate', href: '/corporate' },
          { name: 'Event Videographer in Dallas', href: PATH },
        ]}
      />
      {hero?.muxPlaybackId && heroPoster && hero.publishedAt && (
        <VideoJsonLd
          name={hero.title}
          description={hero.summary ?? 'Convention recap filmed by Semper Fi Media.'}
          thumbnailUrl={heroPoster}
          uploadDate={hero.publishedAt}
          contentUrl={`https://stream.mux.com/${hero.muxPlaybackId}.m3u8`}
        />
      )}
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">EVENT VIDEO · DALLAS–FORT WORTH</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Event Videographer in Dallas
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-bone-muted">
              Conventions, galas, quinceañeras, birthdays, DJ nights and military balls, filmed by
              a Marine-led crew. Prices are published, from {formatPrice(corporateStartingPrice())}.
            </p>
            {hero?.muxPlaybackId && (
              <figure className="mt-10">
                <CinematicVideo playbackId={hero.muxPlaybackId} title={hero.title} poster={heroPoster} className="rounded" priority />
                <figcaption className="mt-3 text-sm text-bone-subtle">{hero.title}, filmed by Semper Fi Media.</figcaption>
              </figure>
            )}
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="#quote">Get a quote for your event</BrassButton>
              <BrassButton href="#cost" variant="outline">See prices</BrassButton>
            </div>
            {review && (
              <figure className="mt-12 max-w-3xl border-l-2 border-brass pl-6">
                <span className="text-brass" role="img" aria-label={`${review.rating ?? 5} out of 5 stars`}>
                  {'★'.repeat(review.rating ?? 5)}
                </span>
                <blockquote className="mt-2 text-bone-muted">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-bone-subtle">{review.author}, Google review</figcaption>
              </figure>
            )}
          </div>
        </section>

        <LeadFormSection
          page={PATH}
          service="event"
          heading="Tell us about your event."
          body="The date, the city and what you want to remember is enough to start. We reply within one business day."
        />

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">WHAT WE FILM</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Pick your kind of event.</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {EVENT_TYPES.map((e) => (
                <Link
                  key={e.href}
                  href={e.href}
                  className="flex flex-col border border-bone/15 bg-gunpowder/80 p-6 transition-colors hover:border-brass"
                >
                  <h3 className="font-serif text-2xl italic leading-tight">{e.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-bone-muted">{e.body}</p>
                  <span className="mt-5 text-sm text-brass">See this work →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="cost" className="scroll-mt-24 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">WHAT IT COSTS AND WHAT YOU GET</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">
              Half a day or a full day. The edit is included.
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CORPORATE_TIERS.map((t) => (
                <div key={t.id} className="border border-bone/15 bg-gunpowder/80 p-8">
                  <h3 className="font-serif text-2xl italic">{t.name}</h3>
                  <p className="mt-3 font-serif text-4xl text-brass">{formatPrice(t.price)}</p>
                  <ul className="mt-6 space-y-2 text-bone-muted">
                    {t.includes.map((line) => (
                      <li key={line} className="flex gap-3">
                        <span className="text-brass">›</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="border border-bone/15 bg-gunpowder/80 p-8">
                <h3 className="font-serif text-2xl italic">Bigger than a day</h3>
                <p className="mt-3 font-serif text-4xl text-brass">Quoted</p>
                <p className="mt-6 text-bone-muted">
                  Several days, several stages or several cameras. We quote it after a free
                  30-minute call, before you commit to anything.
                </p>
              </div>
            </div>
            <dl className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              <div>
                <dt className="font-serif text-xl italic">How fast</dt>
                <dd className="mt-2 text-bone-muted">2–4 weeks for most event films. Rush delivery can be quoted.</dd>
              </div>
              <div>
                <dt className="font-serif text-xl italic">No travel fee in</dt>
                <dd className="mt-2 text-bone-muted">{travelIncludedList()}.</dd>
              </div>
              <div>
                <dt className="font-serif text-xl italic">How it is made</dt>
                <dd className="mt-2 text-bone-muted">Filmed on Sony cinema cameras and cut by hand in DaVinci Resolve.</dd>
              </div>
            </dl>
            <p className="mt-10 text-sm text-bone-subtle">
              <Link href="/pricing" className="text-brass underline">See every published price</Link>
              {' · '}
              <Link href="/corporate/sports-videographer-dallas" className="text-brass underline">Filming a game or a match? See sports video</Link>
            </p>
          </div>
        </section>

        <NicheFeaturedWork eyebrow="EVENT WORK" heading="More events we filmed." caseStudies={more} />

        <FieldNotes category="events" />

        <FaqSection eyebrow="EVENT VIDEO FAQ" heading="Before you book." items={FAQS} />

        <section className="bg-gunpowder px-6 py-20 text-center md:px-12 md:py-24">
          <h2 className="font-serif text-4xl italic md:text-5xl">Have a date?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-bone-muted">
            Send it over and we will tell you if it is open.
          </p>
          <div className="mt-8">
            <BrassButton href="#quote">Check my date</BrassButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

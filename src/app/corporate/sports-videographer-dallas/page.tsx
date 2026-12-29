import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { BreadcrumbJsonLd, ServiceJsonLd, VideoJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { CinematicVideo } from '@/components/media/cinematic-video';
import { LeadFormSection } from '@/components/contact/lead-form-section';
import { getAllTestimonials } from '@/sanity/queries';
import { TRAVEL_FAQ } from '@/lib/event-faqs';
import { travelIncludedList } from '@/lib/service-area';
import { SPORTS_DELIVERY_DAYS, SPORTS_HOURS, SPORTS_INCLUDES, SPORTS_PRICE, SPORTS_PRICE_PHRASE } from '@/lib/sports';
import { formatPrice } from '@/lib/utils';

const PATH = '/corporate/sports-videographer-dallas';
// Our own project: Six Flags and the wrestlers are not clients, so the page does not name them.
const REEL_ID = '00ixLDN4tgLwomEtOqRFVi35R6s6B0102hYa6Bs7ukz01po';
const REEL_TITLE = 'Wrestling highlight reel';
const REEL_POSTER = '/images/sports/wrestling.webp';

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: { absolute: 'Sports Videographer in Dallas | Semper Fi Media' },
  description:
    `Dallas sports videographer for teams, leagues, gyms, promoters and athletes. ${SPORTS_PRICE_PHRASE}, with a highlight film and a vertical reel.`,
};

const WHO_FOR = [
  { title: 'Teams and leagues', body: 'Game highlights, season recaps and videos that help fill next year’s roster.' },
  { title: 'Gyms and coaches', body: 'Training, classes and competition days, cut to show people what it is like to walk in.' },
  { title: 'Promoters', body: 'The entrances, the action and the crowd, cut into a film that helps sell the next show.' },
  { title: 'Athletes', body: 'A highlight reel for your own channels, built around you.' },
];

const FAQS = [
  {
    q: 'How much does a sports videographer cost in Dallas?',
    a: `${SPORTS_PRICE_PHRASE}. That covers up to ${SPORTS_HOURS} hours on site, one 60–90 second highlight film and one vertical reel. Longer days, tournaments and full seasons are quoted before you book.`,
  },
  {
    q: 'How fast do we get the videos?',
    a: `The highlight film and the vertical reel are delivered within ${SPORTS_DELIVERY_DAYS} days.`,
  },
  {
    q: 'What sports have you filmed?',
    a: 'The sports video on this page is ring wrestling, filmed at a night event with moving colored lights and a crowd at the rail. If yours is a different sport, tell us how it runs and we will plan the camera positions with you.',
  },
  {
    q: 'Do we need permission to film at the venue?',
    a: 'Usually, yes. Venues, schools and leagues set their own camera rules, and some events have an exclusive video or broadcast deal. Ask the venue and the league before you book, and get the answer in writing. We can tell you what to ask for: where we can stand, when we can get in, and where the video can be posted.',
  },
  {
    q: 'Can you film athletes under 18?',
    a: 'Yes, with written permission from a parent or guardian for each young athlete who will be featured. The team or organizer collects it before we film. Schools and leagues can have their own rules on top of that.',
  },
  {
    q: 'Can we get vertical videos for Instagram and TikTok?',
    a: 'Yes. One vertical reel is included with every game or event, and more can be added at the published reel prices.',
  },
  TRAVEL_FAQ,
];

export default async function SportsVideographerDallasPage() {
  const review = (await getAllTestimonials()).find((t) => t.source === 'Google' && t.author === 'David Smith');

  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Sports Videographer in Dallas"
        serviceType="Sports videography"
        description="Sports videography in Dallas–Fort Worth for teams, leagues, gyms, promoters and athletes: highlight films and vertical reels."
        url={`https://semperfimedia.llc${PATH}`}
        offers={[{ name: 'One game or event', description: SPORTS_INCLUDES.join(', '), price: String(SPORTS_PRICE) }]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Corporate', href: '/corporate' },
          { name: 'Sports Videographer in Dallas', href: PATH },
        ]}
      />
      <VideoJsonLd
        name={REEL_TITLE}
        description="Wrestling at a Fright Fest event in Arlington, Texas, filmed and cut by Semper Fi Media."
        thumbnailUrl={`https://semperfimedia.llc${REEL_POSTER}`}
        uploadDate="2026-12-23"
        contentUrl={`https://stream.mux.com/${REEL_ID}.m3u8`}
        duration="PT42S"
      />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">SPORTS VIDEO · DALLAS–FORT WORTH</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Sports Videographer in Dallas
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-bone-muted">
              Highlight films and vertical reels for teams, leagues, gyms, promoters and athletes,
              filmed by a Marine-led crew. {SPORTS_PRICE_PHRASE}.
            </p>
            <figure className="mt-10">
              <CinematicVideo playbackId={REEL_ID} title={REEL_TITLE} poster={REEL_POSTER} className="rounded" priority />
              <figcaption className="mt-3 text-sm text-bone-subtle">
                Wrestling at a Fright Fest event in Arlington, Texas. Our own project, filmed and cut by hand in DaVinci Resolve.
              </figcaption>
            </figure>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="#quote">Check my date</BrassButton>
              <BrassButton href="#cost" variant="outline">See what you get</BrassButton>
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
          heading="Tell us about your game, match or gym."
          body="The sport, the date, the venue and where the video will be posted is enough to start. We reply within one business day."
        />

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">WHO IT IS FOR</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Built around how you will use it.</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHO_FOR.map((w) => (
                <div key={w.title} className="border border-bone/15 bg-gunpowder/80 p-6">
                  <h3 className="font-serif text-2xl italic leading-tight">{w.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-muted">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="cost" className="scroll-mt-24 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">WHAT IT COSTS AND WHAT YOU GET</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">One price per game or event.</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border border-brass bg-gunpowder/80 p-8">
                <h3 className="font-serif text-2xl italic">One game or event</h3>
                <p className="mt-3 font-serif text-4xl text-brass">{formatPrice(SPORTS_PRICE)}</p>
                <ul className="mt-6 space-y-2 text-bone-muted">
                  {SPORTS_INCLUDES.map((line) => (
                    <li key={line} className="flex gap-3">
                      <span className="text-brass">›</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-bone/15 bg-gunpowder/80 p-8">
                <h3 className="font-serif text-2xl italic">Tournaments and seasons</h3>
                <p className="mt-3 font-serif text-4xl text-brass">Quoted</p>
                <p className="mt-6 text-bone-muted">
                  Longer days, several games or a whole season. You get the price before you book.
                </p>
              </div>
            </div>
            <p className="mt-10 text-bone-muted">No travel fee in {travelIncludedList()}.</p>
            <p className="mt-4 text-bone-muted">
              Need the banquet or the tournament covered too? See our{' '}
              <Link href="/corporate/event-videographer-dallas" className="text-brass underline">event video page</Link>.
            </p>
          </div>
        </section>

        <FaqSection eyebrow="SPORTS VIDEO FAQ" heading="Before you book." items={FAQS} />

        <section className="bg-gunpowder px-6 py-20 text-center md:px-12 md:py-24">
          <h2 className="font-serif text-4xl italic md:text-5xl">Have a date on the schedule?</h2>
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

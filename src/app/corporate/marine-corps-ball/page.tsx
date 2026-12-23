import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from '@/components/seo/structured-data';
import { MARINE_CORPS_BALLS, TOTAL_BALL_SHORTS } from '@/lib/marine-corps-balls';

const TITLE = 'Marine Corps Ball Videographer | Dallas–Fort Worth';
const DESCRIPTION =
  'Marine Corps Ball videography and cinematography in Dallas–Fort Worth. Full films and dozens of Shorts from three 251st Marine Corps Birthday Balls and a 2025 birthday ceremony, filmed by a Marine-led crew.';

export const metadata: Metadata = {
  alternates: { canonical: '/corporate/marine-corps-ball' },
  title: { absolute: `${TITLE} | Semper Fi Media` },
  description: DESCRIPTION,
};

const FAQ = [
  {
    q: 'What do we get from a Marine Corps Ball shoot?',
    a:
      'A cinematic film of the night, from the posting of the colors to the cake ceremony, plus vertical Shorts cut from the same footage for your unit’s social media. At the 2/14 ball that meant a 7-minute film and 15 Shorts.',
  },
  {
    q: 'Who films the ball?',
    a:
      'Semper Fi Media is run by a Marine Corps veteran. We know the sequence of the ceremony, when to stay out of the way, and why the first piece of cake goes from the oldest Marine to the youngest.',
  },
  {
    q: 'Where do you film Marine Corps Balls?',
    a:
      'We are based in Forney and film across Dallas–Fort Worth, including Fort Worth, Dallas, Arlington and Grand Prairie. Ask about travel for balls outside the area.',
  },
];

export default function MarineCorpsBallPage() {
  return (
    <>
      <ServiceJsonLd
        name="Marine Corps Ball Videography"
        description={DESCRIPTION}
        url="/corporate/marine-corps-ball"
        serviceType="Military ball videography"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Corporate', href: '/corporate' },
          { name: 'Marine Corps Ball', href: '/corporate/marine-corps-ball' },
        ]}
      />
      <FaqJsonLd items={FAQ} />
      <Nav />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">EVENTS · MILITARY BALLS · DFW</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Marine Corps Ball videography.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-bone-muted">
              We filmed three 251st Marine Corps Birthday Balls in Dallas–Fort Worth in November
              2026, after a Marine Corps birthday ceremony in 2025. Each one got a cinematic film,
              and from the same footage we cut {TOTAL_BALL_SHORTS} Shorts in all for social media. Filmed and cut by hand in
              DaVinci Resolve by a Marine-led crew.
            </p>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
            {MARINE_CORPS_BALLS.map((b) => (
              <Link key={b.slug} href={`/corporate/marine-corps-ball/${b.slug}`} className="group block">
                <div className="relative aspect-video overflow-hidden bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${b.film.id}/hqdefault.jpg`}
                    alt={`${b.name} film`}
                    loading="lazy"
                    width={480}
                    height={360}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <DataLabel className="mt-5 mb-2">
                  {b.when.toUpperCase()} · {b.film.length} FILM · {b.shorts.length}{' '}
                  {b.shorts.length === 1 ? 'SHORT' : 'SHORTS'}
                </DataLabel>
                <h2 className="font-serif text-2xl italic leading-tight md:text-3xl">
                  {b.name}
                </h2>
                <DataLabel className="mt-4 text-brass transition-transform group-hover:translate-x-2">
                  WATCH THE FILM →
                </DataLabel>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[900px]">
            <DataLabel className="mb-4">QUESTIONS</DataLabel>
            <h2 className="mb-10 font-serif text-4xl italic md:text-5xl">Before your ball.</h2>
            <dl className="space-y-8">
              {FAQ.map((f) => (
                <div key={f.q}>
                  <dt className="font-serif text-2xl italic">{f.q}</dt>
                  <dd className="mt-3 text-bone-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 text-center md:px-12 md:py-24">
          <p className="mb-6 font-serif text-2xl italic md:text-3xl">
            Planning your unit’s Marine Corps Ball?
          </p>
          <BrassButton href="/contact">Book your ball</BrassButton>
          <p className="mt-8 text-bone-muted">
            <Link href="/corporate/event-videographer-dallas" className="text-brass underline">
              See every kind of event we film
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { ServingArea } from '@/components/seo/serving-area';
import { FieldNotes } from '@/components/blog/field-notes';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { getCaseStudiesByCategory } from '@/sanity/queries';
import { BOOKING_FAQ, REVIEW_FAQ, TRAVEL_FAQ, corporateCostFaq } from '@/lib/event-faqs';
import { corporateStartingPrice, corporateTierPhrase, formatPrice } from '@/lib/corporate';

export const metadata: Metadata = {
  alternates: { canonical: '/corporate/quinceaneras' },
  title: { absolute: 'Quinceañera Videographer in Dallas–Fort Worth' },
  description:
    'Quinceañera films in Dallas and Fort Worth: Mass, court, vals, surprise dance and reception, filmed on cinema cameras with reels the family can share.',
};

const WHO = [
  'Quinceañeras across the Dallas–Fort Worth metroplex',
  'Families planning traditional or modern quinces',
  'Multi-venue days (Mass → reception → after-party)',
  'Full court choreography and surprise dance reveal coverage',
  'Bilingual families — filmmakers who respect the tradition and the language',
  'Destination quinces (Texas, regional Mexico, beyond) — quoted separately',
];

const WHY = [
  {
    title: 'We understand the tradition.',
    body: "The changing of the shoes, the vals, the court, the surprise dance, the toast — these aren't just scenes on a shot list. They're the whole reason the film exists. We know what to protect and when to step back.",
  },
  {
    title: 'Cinema craft, not event-videographer workflow.',
    body: 'Your quinceañera film should feel like a cinema wedding — cinematic lenses, careful color, real music licensing. Not a highlight reel cut over a pop song. We treat a quince the same way we treat our signature wedding tier.',
  },
  {
    title: 'Social reels that make the cousins share.',
    body: 'Hero film for the family. Vertical social reels for the quinceañera. The fifteen-year-old wants something to post the next morning, so vertical cuts come with Brand Film and can be added to any job.',
  },
  {
    title: 'Scalable coverage for the day.',
    body: 'Standard quince runs solo-operator with a second angle locked off. Larger days with surprise dance reveals, multi-venue logistics, or extended receptions scale up to a full crew.',
  },
];

const FAQS = [
  corporateCostFaq('a quinceañera film'),
  {
    q: 'What parts of the day do you film?',
    a: 'The Mass, the court entrance, the changing of the shoes, the vals, the surprise dance, the toast and the reception. Tell us on the discovery call which moments matter most to your family and they go on the shot list.',
  },
  {
    q: '¿Hablan español?',
    a: 'Sí. This page is available in Spanish at semperfimedia.llc/es/quinceaneras, and planning calls can be in Spanish or English.',
  },
  TRAVEL_FAQ,
  BOOKING_FAQ,
  REVIEW_FAQ,
];

export default async function QuinceanerasPage() {
  const featured = await getCaseStudiesByCategory('quinceanera', 4);
  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Quinceañera Videographer in Dallas–Fort Worth"
        serviceType="Quinceañera videography"
        description="Cinema-grade quinceañera films for Dallas–Fort Worth families. Mass, court, vals, surprise dance and reception coverage with social reels."
        url="https://semperfimedia.llc/corporate/quinceaneras"
      />
      <BreadcrumbJsonLd items={[
        { name: 'Home', href: '/' },
        { name: 'Corporate', href: '/corporate' },
        { name: 'Quinceañeras', href: '/corporate/quinceaneras' },
      ]} />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">SERVICE · QUINCEAÑERAS</DataLabel>
            <h1 className="max-w-4xl font-serif text-4xl italic leading-[1.05] md:text-6xl">
              Quinceañera Videographer in Dallas–Fort Worth
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-brass md:text-3xl">
              A film worthy of the day she turns fifteen.
            </p>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted">
              Cinema-grade quinceañera videography for Dallas–Fort Worth families. Mass, court,
              vals, surprise dance, reception — every tradition captured the way the family
              will want to remember it, and the quinceañera will actually want to share.
            </p>
            <p className="mt-6 max-w-2xl text-sm text-bone-muted">
              <span className="text-brass">From {formatPrice(corporateStartingPrice())}.</span> Delivered on the Corporate
              tiers — {corporateTierPhrase()}.{' '}
              <Link href="/pricing#corporate" className="text-brass underline">
                See full pricing
              </Link>
              .
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="/contact">Book a quinceañera</BrassButton>
              <BrassButton href="/pricing" variant="outline">
                See pricing
              </BrassButton>
            </div>
          </div>
        </section>

        <NicheFeaturedWork
          eyebrow="QUINCEAÑERA WORK · DFW"
          heading="Recent quinces, the way they actually happened."
          caseStudies={featured}
        />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <DataLabel className="mb-5">WHO WE WORK WITH</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                Families who take the day seriously.
              </h2>
              <ul className="mt-6 space-y-3 text-bone-muted">
                {WHO.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-brass">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <DataLabel className="mb-5">WHY SEMPER FI FOR YOUR QUINCE</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                Respect for tradition. Cinema-grade finish.
              </h2>
              <div className="mt-6 space-y-5">
                {WHY.map((item) => (
                  <div key={item.title}>
                    <h3 className="font-serif text-xl italic">{item.title}</h3>
                    <p className="mt-1 text-bone-muted leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FieldNotes
          category="events"
          lead={[
            'quinceanera-videographer-dallas-cost-guide',
            'quinceanera-timeline-mass-to-last-dance',
            'quinceanera-video-checklist-two-weeks-before',
          ]}
        />

        <FaqSection eyebrow="QUINCEAÑERA FAQ" heading="What families ask first." items={FAQS} />

        <ServingArea eventType="quinceañeras" />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-serif text-4xl italic md:text-5xl">
              Date on the calendar?
            </h2>
            <p className="mt-6 text-lg text-bone-muted">
              Free 30-minute discovery call. Bring the date, the venue, the vision — we&apos;ll
              build the coverage plan and lock the date.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
              <BrassButton href="/work" variant="outline">
                See Quince Work
              </BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

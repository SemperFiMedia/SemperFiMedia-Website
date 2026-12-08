import type { Metadata } from 'next';
import { FX3_LENS, A7S3_LENS } from '@/lib/gear';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { ServingArea } from '@/components/seo/serving-area';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { getCaseStudiesByCategory } from '@/sanity/queries';
import { corporateStartingPrice, corporateTierById, corporateTierPhrase, formatPrice } from '@/lib/corporate';
import { socialReelLadderLabel } from '@/lib/social-reels';
import { HALF_DAY_FAQ, HOURLY_FAQ, REVISIONS_FAQ, TRAVEL_FAQ, corporateCostFaq } from '@/lib/event-faqs';

const CORPORATE_FROM = formatPrice(corporateStartingPrice());
const BRAND_FILM = formatPrice(corporateTierById('brand-film').price);

const TITLE = 'Small Business Video Production in Dallas–Fort Worth';

export const metadata: Metadata = {
  alternates: { canonical: '/corporate/small-business' },
  // Already 52 characters; the brand suffix would push it past what Google shows.
  title: { absolute: TITLE },
  description:
    `Small business video production in Dallas–Fort Worth. Brand films from ${CORPORATE_FROM}, plus talking-head and interview videos for owners and solo professionals.`,
};

const WHO = [
  'Dallas-area restaurants, bars, and hospitality',
  'Med spas, aesthetics clinics, dental practices, wellness studios',
  'Law firms, financial advisors, and professional services',
  'Trades: HVAC, flooring, contractors, custom fabrication',
  'Independent retail, salons, boutique fitness, specialty shops',
  'SaaS founders and DFW startups needing their first real brand film',
  'Solo professionals who are the face of their business: advisors, consultants, speakers and coaches',
];

const WHY = [
  {
    title: 'Published pricing, no mystery.',
    body: `Brand films start at ${CORPORATE_FROM}. Full-day shoots run ${BRAND_FILM}. Custom productions are quoted transparently after a discovery call. No "enterprise pricing" games.`,
  },
  {
    title: 'The cinematic polish agencies charge $15k for.',
    body: `Sony FX3 and A7S III cinema rigs on ${FX3_LENS} and ${A7S3_LENS} glass, full audio and lighting kit on every shoot. We color grade to your brand — not to a generic template.`,
  },
  {
    title: 'Built for independent operators.',
    body: `We understand small-business cash flow. We won't pitch you a $20k retainer when a one-time ${BRAND_FILM} film solves the problem. We scope the work to what you actually need.`,
  },
  {
    title: 'One owner-operator across every project.',
    body: "TJ runs discovery, production, and post on every job. You don't get handed to a junior, bounced to a producer, or stuck in agency ticket queues.",
  },
];

const FAQS = [
  corporateCostFaq('a small business video'),
  {
    q: 'Do you film talking-head videos?',
    a: `Yes. A talking-head video is you on camera, speaking straight to your customers. We light it, mic it and film it at your location with the full audio and lighting kit that comes on every shoot, then cut it into a finished film. It is delivered on the Corporate tiers: ${corporateTierPhrase()}. Short vertical cuts for Reels, TikTok and Shorts come with Brand Film and can be added to any shoot: ${socialReelLadderLabel()}.`,
  },
  HALF_DAY_FAQ,
  HOURLY_FAQ,
  TRAVEL_FAQ,
  REVISIONS_FAQ,
];

export default async function SmallBusinessPage() {
  const featured = await getCaseStudiesByCategory('small-business', 4);
  return (
    <>
      <Nav />
      <ServiceJsonLd
        name={TITLE}
        serviceType="Small business video production"
        description={`Cinema-grade brand films, commercials, and storytelling videos for Dallas–Fort Worth small businesses. Starting at ${CORPORATE_FROM}. No agency markup.`}
        url="https://semperfimedia.llc/corporate/small-business"
      />
      <BreadcrumbJsonLd items={[
        { name: 'Home', href: '/' },
        { name: 'Corporate', href: '/corporate' },
        { name: 'Small Business', href: '/corporate/small-business' },
      ]} />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">SERVICE · SMALL BUSINESS</DataLabel>
            <h1 className="max-w-4xl font-serif text-4xl italic leading-[1.05] md:text-6xl">
              {TITLE}
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-brass md:text-3xl">
              Big-agency polish. Independent operator pricing.
            </p>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted">
              Brand films, talking-head and interview videos, and commercials for Dallas–Fort Worth
              restaurants, trades, law firms, med spas, independent retailers and solo
              professionals. Built by a Marine who knows you didn't start a business to
              write $15,000 video checks.
            </p>
            <p className="mt-6 max-w-2xl text-sm text-bone-muted">
              <span className="text-brass">From {formatPrice(corporateStartingPrice())}.</span> Delivered on the Corporate
              tiers — {corporateTierPhrase()}.{' '}
              <Link href="/pricing#corporate" className="text-brass underline">
                See full pricing
              </Link>
              .
            </p>
            <p className="mt-4 max-w-2xl text-sm text-bone-muted">
              Need a home studio set up, or coaching on camera?{' '}
              <Link href="/corporate/talking-head-video" className="text-brass underline">
                See talking-head video and studio setup
              </Link>
              .
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="/contact">Book a brand film</BrassButton>
              <BrassButton href="/pricing" variant="outline">
                See pricing
              </BrassButton>
            </div>
          </div>
        </section>

        <NicheFeaturedWork
          eyebrow="SMALL BUSINESS WORK · DFW"
          heading="Recent brand films from Dallas independents."
          caseStudies={featured}
        />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <DataLabel className="mb-5">WHO WE WORK WITH</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                The businesses keeping Dallas independent.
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
              <DataLabel className="mb-5">WHY SEMPER FI FOR YOUR BRAND</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                Cinema craft. Real pricing. One call.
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

        <FaqSection
          eyebrow="SMALL BUSINESS VIDEO FAQ"
          heading="What owners ask before they book."
          items={FAQS}
        />

        <ServingArea eventType="small business videos, talking-head videos and brand films" />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-serif text-4xl italic md:text-5xl">
              Tell us about the business.
            </h2>
            <p className="mt-6 text-lg text-bone-muted">
              Free 30-minute discovery call. Bring the story, the goals, the budget — we'll tell
              you exactly what we'd do with them.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
              <BrassButton href="/work" variant="outline">
                See Brand Work
              </BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

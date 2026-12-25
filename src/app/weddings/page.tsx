import type { Metadata } from 'next';
import Link from 'next/link';
import {
  WEDDING_TIERS as TIERS,
  WEDDING_ADD_ONS as ADD_ONS,
  weddingAddOnPriceLabel,
  formatPrice,
  weddingStartingPrice,
  weddingBundlePhrase,
  rawFootageDrivePrice,
  weddingTierSummary,
  contentCreationPricePhrase,
} from '@/lib/weddings';
import { FX3_LENS, A7S3_LENS } from '@/lib/gear';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { PricingTier } from '@/components/pricing/pricing-tier';
import { ServiceJsonLd, FaqJsonLd } from '@/components/seo/structured-data';
import { ServingArea } from '@/components/seo/serving-area';
import { FieldNotes } from '@/components/blog/field-notes';
import { REVISIONS_FAQ, TRAVEL_FAQ } from '@/lib/event-faqs';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { TestimonialsGrid } from '@/components/social-proof/testimonials-grid';
import { WeddingConfigurator } from '@/components/weddings/wedding-configurator';
import { ProposalForm } from '@/components/weddings/proposal-form';
import { getCaseStudiesByCategory, getAllTestimonials } from '@/sanity/queries';

const WEDDING_FROM = formatPrice(weddingStartingPrice());

export const metadata: Metadata = {
  title: 'Wedding Videographer in Dallas–Fort Worth',
  description:
    `Documentary-style wedding films in Dallas and Fort Worth, shot on cinema cameras. Three published packages from ${WEDDING_FROM}. No hidden fees.`,
  alternates: {
    canonical: 'https://semperfimedia.llc/weddings',
    languages: { 'es-US': 'https://semperfimedia.llc/es/weddings' },
  },
};

const PROCESS = [
  {
    n: '01',
    title: 'Discovery Call',
    body: 'A free 30-minute call. We map the day — venue, ceremony, key family, the moments you can\'t miss. No pressure, no upsell. You leave with a plan.',
  },
  {
    n: '02',
    title: 'Film Day',
    body: 'TJ leads the crew. Cinema cameras, documentary craft, zero interruptions to your day. We work the room like guests, not paparazzi. The film is built while you live the day.',
  },
  {
    n: '03',
    title: 'The Story',
    body: 'Your wedding edited like a Netflix documentary — real moments, intimate pacing, soundtrack-driven. Delivered in 4–8 weeks. Replayed for 50 years.',
  },
];

const FAQ = [
  {
    q: 'How much does a wedding videographer cost in Dallas–Fort Worth?',
    a: `Our three wedding packages are published: ${weddingTierSummary()}. Add-ons and travel are priced on this page too, so the quote matches what you read here.`,
  },
  {
    q: 'How far in advance should we book?',
    a: 'For peak Texas wedding season (March–June, September–November), book 6–9 months out. Off-peak weddings can sometimes be booked 2–3 months out. The discovery call is free regardless of date.',
  },
  {
    q: 'Do you travel for destination weddings?',
    a: 'Yes. Destination weddings outside Dallas–Fort Worth are quoted with travel, lodging, and any per diem. We\'ve filmed in Texas, regional Mexico, and beyond. Tell us where on the discovery call.',
  },
  {
    q: 'How long until we get our film?',
    a: 'Standard delivery is 4–8 weeks for the cinematic highlight. The Heirloom tier includes a 48-hour social teaser so you have something to share immediately. Rush delivery is available for an added fee.',
  },
  {
    q: 'Will we get the raw footage?',
    a: `Raw footage is available as an add-on (${formatPrice(rawFootageDrivePrice())} hard drive, a copy of the files with no rights transferred) or as part of a full Raw Footage Buyout (100% of the project cost, and all rights in the film and footage transfer to you). Most couples don\'t need the raw — but if you want it, we deliver it.`,
  },
  {
    q: 'What if it rains?',
    a: 'We pivot. Cinema cameras handle weather, drone flies on the next clear window, and indoor backup plans get scoped on the discovery call. Texas weather doesn\'t kill weddings — bad planning does.',
  },
  {
    q: 'Do you film LGBTQ+ weddings?',
    a: 'Absolutely. Every couple, every story, full craft. Always Faithful means always.',
  },
  {
    q: 'What\'s the deposit?',
    a: '50% to lock the date. Remaining balance due one week before the wedding day. We accept ACH, card (industry-standard processing fee), or check.',
  },
  {
    q: 'Can we add packages or change tiers later?',
    a: `Yes. Upgrades and add-ons are welcome up to 30 days before the wedding day. Book two or more film add-ons (Proposal, Engagement, Wedding Teaser) and ${weddingBundlePhrase()}. The price builder applies it automatically.`,
  },
  TRAVEL_FAQ,
  REVISIONS_FAQ,
];

const WEDDING_TIERS = TIERS.map((tier) => ({
  label: tier.label,
  name: tier.name,
  price: formatPrice(tier.price),
  priceNote: 'flat',
  includes: [...tier.includes],
  highlighted: tier.highlighted,
}));

const WEDDING_ADDONS = ADD_ONS.map((addOn) => ({
  name: addOn.name,
  price: weddingAddOnPriceLabel(addOn),
  note: addOn.note,
}));

const WHY = [
  {
    title: 'Marine-led, owner-operator.',
    body: 'TJ is on every shoot — never handed off to a junior, never bounced through an account manager. United States Marine Corps veteran. Every wedding handled with the respect we\'d give our own family.',
  },
  {
    title: 'Documentary-first, not highlight-reel.',
    body: 'We don\'t cut to pop-song templates. Your film is built like a short documentary — character, pacing, soundtrack, story arc. Netflix-style craft for a day worth that level of work.',
  },
  {
    title: 'Published pricing. No mystery invoicing.',
    body: 'Every tier and every add-on is published — no "request a quote" gatekeeping. What you read is what you pay. The only surprises are in your film.',
  },
  {
    title: 'Cinema-grade kit on every wedding.',
    body: `Sony FX3 and A7S III cinema cameras on ${FX3_LENS} and ${A7S3_LENS} glass, lavs + boom audio, drone (where permitted), professional color grade. The same kit luxury studios charge $15k+ for — at independent operator pricing.`,
  },
];

export default async function WeddingsPage() {
  const [featured, testimonials] = await Promise.all([
    getCaseStudiesByCategory('wedding', 4),
    getAllTestimonials(),
  ]);

  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Wedding Videographer in Dallas–Fort Worth"
        serviceType="Wedding videography"
        description={`Marine-led cinema wedding videography in Dallas–Fort Worth and destination. Documentary-style wedding films from ${WEDDING_FROM}.`}
        url="https://semperfimedia.llc/weddings"
      />
      <FaqJsonLd items={FAQ} />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">CINEMA WEDDINGS · DALLAS / DFW / DESTINATION</DataLabel>
            <h1 className="max-w-4xl font-serif text-4xl italic leading-[1.05] md:text-6xl">
              Wedding Videographer in Dallas–Fort Worth
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-brass md:text-3xl">
              Your wedding day, filmed like a Netflix documentary.
            </p>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted md:text-xl">
              Cinema cameras. Real moments. The day rendered the way it actually felt — not a
              checklist highlight reel. Marine-led, owner-operator, transparently priced
              from {WEDDING_FROM}.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="/contact">Book a Discovery Call</BrassButton>
              <BrassButton href="#films" variant="outline">
                See Wedding Films
              </BrassButton>
            </div>
          </div>
        </section>

        <section className="bg-black px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[900px] text-center">
            <DataLabel className="mb-6">THE #1 POST-WEDDING REGRET</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">
              The photos freeze the day.
              <br />
              <span className="text-brass">The film lets you live it again.</span>
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-bone-muted">
              The most common regret couples have after the wedding isn&apos;t the venue, the dress,
              or the food. It&apos;s not having a film. Photos catch a moment. A film catches the
              day — your dad&apos;s face during the toast, the way your bridesmaid laughed at the
              speech, the first three notes of your first-dance song. Semper Fi Media films your
              wedding like a Netflix documentary. Real, intimate, cinematic.
            </p>
          </div>
        </section>

        <div id="films" />
        <NicheFeaturedWork
          eyebrow="WEDDING FILMS · DFW & DESTINATION"
          heading="Recent wedding work."
          caseStudies={featured}
        />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-4">YOUR WEDDING IN THREE STEPS</DataLabel>
            <h2 className="mb-12 font-serif text-4xl italic leading-tight md:text-5xl">
              Stress-free from discovery to delivery.
            </h2>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {PROCESS.map((step) => (
                <div key={step.n} className="border-l border-brass/40 pl-6">
                  <div className="data-label text-brass">{step.n}</div>
                  <h3 className="mt-3 font-serif text-2xl italic">{step.title}</h3>
                  <p className="mt-3 text-bone-muted leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-32 border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel className="mb-3">WEDDING PRICING · THREE TIERS · PUBLISHED RATES</DataLabel>
            <p className="mb-10 max-w-2xl text-bone-muted">
              Three flat-priced wedding packages. Every tier includes USB delivery, free YouTube
              + Facebook premiere, and full music licensing. No mystery add-ons, no inflated
              invoices.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {WEDDING_TIERS.map((tier) => (
                <PricingTier key={tier.name} {...tier} href="/contact" />
              ))}
            </div>
            <p className="mt-10 text-bone-muted">
              Want vertical reels for Instagram and TikTok? {contentCreationPricePhrase()}.{' '}
              <Link href="/weddings/content-creator-dallas" className="text-brass underline">See wedding content creation</Link>.
            </p>
          </div>
        </section>

        <section className="border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel className="mb-3">WEDDING ADD-ONS</DataLabel>
            <p className="mb-10 max-w-2xl text-bone-muted">
              Stack any of these onto your tier. Book two or more film add-ons (Proposal,
              Engagement, Wedding Teaser) and {weddingBundlePhrase()}.
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {WEDDING_ADDONS.map((addon) => (
                <div
                  key={addon.name}
                  className="flex flex-col border border-bone/15 bg-gunpowder/80 p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg italic">{addon.name}</h3>
                    <div className="font-serif text-xl text-brass">{addon.price}</div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-bone-muted">{addon.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <WeddingConfigurator />

        <section
          className="border-t border-brass/15 bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 py-20 md:px-12 md:py-28"
          aria-label="Get a custom AI proposal"
        >
          <div className="mx-auto max-w-[900px]">
            <DataLabel className="mb-4 text-brass">AI-WRITTEN · DELIVERED IN 30 SECONDS</DataLabel>
            <h2 className="mb-4 font-serif text-4xl italic leading-tight md:text-5xl">
              Want a personalized proposal,
              <br />
              written for your day?
            </h2>
            <p className="mb-10 text-lg leading-relaxed text-bone-muted">
              Tell us about your wedding in a few sentences. Our AI — trained on Semper Fi
              Media&apos;s pricing, packages, and brand voice — drafts a custom proposal in TJ&apos;s
              voice and emails it to your inbox. Tier recommendation, add-on suggestions, the
              specific moments we&apos;ll capture for you. Read it tonight, book the call tomorrow.
            </p>
            <ProposalForm />
          </div>
        </section>

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-4">WHY SEMPER FI MEDIA</DataLabel>
            <h2 className="mb-12 font-serif text-4xl italic leading-tight md:text-5xl">
              Built different. On purpose.
            </h2>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {WHY.map((item) => (
                <div key={item.title}>
                  <h3 className="font-serif text-2xl italic">{item.title}</h3>
                  <p className="mt-3 text-bone-muted leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[900px]">
            <DataLabel className="mb-5">★★★★★ · GOOGLE REVIEW</DataLabel>
            <blockquote className="font-serif text-3xl italic leading-snug md:text-4xl">
              &ldquo;TJ and his crew were amazing! They were professional, organized and very
              detail oriented. He listened to my ideas and executed my vision. Thanks again for
              capturing those special moments with our family and friends!&rdquo;
            </blockquote>
            <DataLabel tone="muted" className="mt-6">
              SABRINA WEDDLES
            </DataLabel>
          </div>
        </section>

        <TestimonialsGrid
          testimonials={testimonials}
          eyebrow="MORE REVIEWS"
          heading="Real couples. Real reviews."
          limit={6}
        />

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[900px]">
            <DataLabel className="mb-4">WEDDING FAQ</DataLabel>
            <h2 className="mb-10 font-serif text-4xl italic leading-tight md:text-5xl">
              The questions every couple asks.
            </h2>
            <div className="space-y-4">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-bone/10 pb-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl italic transition-colors hover:text-brass">
                    {item.q}
                    <span className="text-brass transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-bone-muted leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FieldNotes category="weddings" />

        <ServingArea eventType="weddings" />

        <section className="bg-gradient-to-br from-texas-umber via-golden-hour to-bone px-6 py-20 text-gunpowder md:px-12 md:py-28">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-serif text-4xl italic leading-tight md:text-6xl">
              Let&apos;s film a wedding worth re-watching.
            </h2>
            <p className="mt-6 text-lg" style={{ color: '#2a1a08' }}>
              Free 30-minute discovery call. Bring the date, the venue, the vision — we&apos;ll
              build the coverage plan and lock the date.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

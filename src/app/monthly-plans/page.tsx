import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { ServiceJsonLd } from '@/components/seo/structured-data';
import { cn } from '@/lib/utils';
import {
  LEAD_MAGNET_URL,
  MONTHLY_PLANS,
  MONTHLY_PLAN_MINIMUM_MONTHS,
  formatPrice,
  monthlyPriceLabel,
  type MonthlyPlan,
} from '@/lib/monthly-plans';
import { REVISION_ROUNDS } from '@/lib/revisions';
import { HOURLY_RATE } from '@/lib/hourly-rate';
import { MILEAGE_RATE_PHRASE, travelIncludedList } from '@/lib/service-area';

const PLAN_PRICES = MONTHLY_PLANS.map((p) => `${p.name} ${monthlyPriceLabel(p)}`).join(', ');
const DESCRIPTION = `Three monthly video and reels plans for DFW businesses, one shoot day a month: ${PLAN_PRICES}.`;

export const metadata: Metadata = {
  alternates: { canonical: '/monthly-plans' },
  title: { absolute: 'Monthly Video and Reels Plans for DFW Businesses | Semper Fi Media' },
  description: DESCRIPTION,
};

function planLines(plan: MonthlyPlan): string[] {
  return [
    `On-site shoot up to ${plan.shootHours} hrs`,
    `${plan.heroVideos} hero videos (60–90 s)`,
    `${plan.reels} vertical reels`,
    plan.photoDrops === 0 ? 'No photo drops' : `${plan.photoDrops} photo drop${plan.photoDrops > 1 ? 's' : ''} a month`,
    plan.accountManagement
      ? `We run Facebook, Instagram and YouTube: ${plan.accountManagement}`
      : 'Content delivered. You post it.',
    `${plan.deliveryDays}-day delivery`,
    `${REVISION_ROUNDS} revision rounds`,
    ...(plan.priorityScheduling ? ['Priority scheduling'] : []),
    ...(plan.monthlyReport ? ['Monthly performance report'] : []),
    ...(plan.priceLocked ? ['Price locked for the term'] : []),
  ];
}

const INCLUDED = [
  'TJ films every shoot himself.',
  'Sony FX3 cinema camera, lighting and audio.',
  'Color grade, sound design and licensed music.',
  'Captions burned in for silent autoplay.',
  'Every video is cut by hand.',
  'Use every finished edit, for as long as you like.',
];

export default function MonthlyPlansPage() {
  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Monthly Video and Reels Plans"
        description={DESCRIPTION}
        url="https://semperfimedia.llc/monthly-plans"
        serviceType="Social media video production"
        offers={MONTHLY_PLANS.map((p) => ({
          name: `${p.name} monthly plan`,
          description: `${p.heroVideos} hero videos and ${p.reels} vertical reels a month from one shoot of up to ${p.shootHours} hours.`,
          price: String(p.price),
          url: '/monthly-plans',
        }))}
      />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">MONTHLY PLANS · DFW BUSINESSES</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              One shoot day a month. Your feed never goes quiet.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted">
              You run the jobs. We&apos;re your content team: we film it, cut it, post it, and show
              you every month what worked.
            </p>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 lg:grid-cols-3">
            {MONTHLY_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  'flex flex-col border p-8 md:p-10',
                  plan.bestValue
                    ? 'border-brass bg-gradient-to-b from-texas-umber/40 to-gunpowder'
                    : 'border-bone/15 bg-gunpowder/80'
                )}
              >
                <DataLabel className="mb-3">{plan.bestValue ? 'BEST VALUE' : 'MONTHLY PLAN'}</DataLabel>
                <h2 className="font-serif text-3xl italic">{plan.name}</h2>
                <p className="mt-2 text-sm text-bone-subtle">{plan.forWho}</p>
                <div className="mt-6 flex flex-wrap items-baseline gap-3">
                  <span className="font-serif text-5xl text-brass">{formatPrice(plan.price)}</span>
                  <span className="text-sm text-bone-subtle">/mo</span>
                  <span className="text-sm text-bone-subtle">
                    <s>{formatPrice(plan.value)}</s> value
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-3 text-sm text-bone-muted">
                  {planLines(plan).map((line) => (
                    <li key={line} className="flex gap-3">
                      <span className="text-brass">›</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <BrassButton href="/contact" variant={plan.bestValue ? 'filled' : 'outline'}>
                    Book a 30-minute call
                  </BrassButton>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel as="h2" className="mb-8">INCLUDED IN EVERY PLAN</DataLabel>
            <ul className="grid grid-cols-1 gap-4 text-bone-muted md:grid-cols-2">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="text-brass">›</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-12 space-y-2 text-xs text-bone-subtle">
              <li>{MONTHLY_PLAN_MINIMUM_MONTHS}-month minimum to start.</li>
              <li>
                {REVISION_ROUNDS} revision rounds included; extra rounds are {formatPrice(HOURLY_RATE)}/hr.
              </li>
              <li>
                Travel is included in {travelIncludedList()}. Elsewhere it&apos;s {MILEAGE_RATE_PHRASE}.
              </li>
              <li>Videos and reels don&apos;t roll over from month to month.</li>
            </ul>
          </div>
        </section>

        <section className="bg-black px-6 py-16 text-center md:px-12 md:py-20">
          <h2 className="font-serif text-3xl italic md:text-4xl">See if a plan fits your business.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <BrassButton href="/contact">Book a 30-minute call</BrassButton>
          </div>
          {LEAD_MAGNET_URL && (
            <p className="mt-6 text-sm text-bone-muted">
              Not ready?{' '}
              <Link href={LEAD_MAGNET_URL} className="text-brass underline hover:no-underline">
                Get the free 30-Day Reels Plan.
              </Link>
            </p>
          )}
          <p className="mt-6 text-sm text-bone-subtle">
            Want one-off reels instead? <Link href="/social-reels" className="text-brass underline hover:no-underline">See reel pricing</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

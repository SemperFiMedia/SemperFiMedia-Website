import type { Metadata } from 'next';
import { HOSTING_MONTHLY, websiteTierSummary, formatPrice } from '@/lib/website-design';
import { trailerStartingPrice } from '@/lib/trailer-editing';
import { MUSIC_VIDEO_PRICE } from '@/lib/music-videos';
import { SESSION_CAPTURE_PRICE } from '@/lib/session-capture';
import { dronePriceSummary } from '@/lib/drone';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { PricingTier } from '@/components/pricing/pricing-tier';
import { ServiceJsonLd } from '@/components/seo/structured-data';
import { CORPORATE_TIERS as PRICED_TIERS } from '@/lib/corporate';

export const metadata: Metadata = {
  alternates: { canonical: '/corporate' },
  title: 'Corporate Video Production — Dallas',
  description:
    'Corporate video production in Dallas–Fort Worth. Brand films, first-responder and tactical video, church and nonprofit films, small business storytelling, and music videos. Cinema-grade video at Semper Fi Media pricing.',
};

const NICHES = [
  {
    href: '/corporate/mission-and-tactical',
    label: 'FLAGSHIP',
    title: 'Mission & Tactical',
    description:
      'First responders, police agencies, firearm brands, defense contractors, veteran-adjacent organizations. Marine-led by a filmmaker who knows the culture.',
    emphasized: true,
  },
  {
    href: '/session-capture',
    label: 'SPEAKERS & KEYNOTES',
    title: 'Session Capture',
    description:
      `Conference speakers, panelists, and keynote presenters. One session recorded properly — 4K cinema camera, dual-redundant audio off the house sound board, slides cut in. ${formatPrice(SESSION_CAPTURE_PRICE)} flat, delivered in 14 days.`,
    emphasized: false,
  },
  {
    href: '/corporate/faith-and-community',
    label: 'VALUES-ALIGNED',
    title: 'Faith & Community',
    description:
      'Texas churches, ministries, and nonprofits. Video that communicates mission with warmth and cinematic craft — not stock footage and cliché.',
    emphasized: false,
  },
  {
    href: '/corporate/small-business',
    label: 'ACCESSIBLE PREMIUM',
    title: 'Small Business Storytelling',
    description:
      'Dallas restaurants, law firms, med spas, trades and solo professionals. Brand films, talking-head and interview videos with big-agency polish, at pricing built for independent operators.',
    emphasized: false,
  },
  {
    href: '/corporate/promos',
    label: 'PROMOS',
    title: 'Promos & Commercials',
    description:
      'Promo reels and commercials for parks, venues and brands. See the Six Flags Over Texas promos.',
    emphasized: false,
  },
  {
    href: '/corporate/talking-head-video',
    label: 'ON CAMERA',
    title: 'Talking-Head Video & Studio Setup',
    description:
      'Coaches, consultants, speakers and owners who are the face of their business. We film you at your home or office, or set up the gear you own and teach you to record on your own. Custom quoted.',
    emphasized: false,
  },
  {
    href: '/corporate/music-videos',
    label: 'CASH FLOW',
    title: 'Music Videos',
    description:
      `Artists, labels, and venues. ${formatPrice(MUSIC_VIDEO_PRICE)} anchor price. Fast turnaround. Creative direction that treats your track like it deserves the screen.`,
    emphasized: false,
  },
  {
    href: '/corporate/drone',
    label: 'AERIAL',
    title: 'Drone Work',
    description:
      `Cinematic aerial footage and drone photography. Roofing condition reports, real estate listings, brand-film exteriors, event recaps. Flown and edited in-house. From ${dronePriceSummary()}.`,
    emphasized: false,
  },
  {
    href: '/corporate/trailer-editing',
    label: 'POST-ONLY',
    title: 'Trailer Editing',
    description:
      `Short films, features, and pitch reels. You shot the film — we cut the trailer that gets it seen. Post-production only, from ${formatPrice(trailerStartingPrice())}.`,
    emphasized: false,
  },
  {
    href: '/corporate/website-design',
    label: 'DIGITAL PRESENCE',
    title: 'Website Design',
    description:
      `Custom-HTML coded sites — never templates. Four Marine-themed tiers walking the rank ladder: ${websiteTierSummary()}. Client-owned domains, optional managed hosting at ${formatPrice(HOSTING_MONTHLY)}/mo.`,
    emphasized: false,
  },
  {
    href: '/corporate/conventions',
    label: 'CROWD ENERGY',
    title: 'Conventions',
    description:
      'Cosplay, horror, comic, gaming, and trade cons. Recap reels that move next year\u2019s tickets. Show-floor discipline with cinema craft.',
    emphasized: false,
  },
  {
    href: '/corporate/marine-corps-ball',
    label: 'MILITARY BALLS',
    title: 'Marine Corps Balls',
    description:
      'Three 251st Marine Corps Birthday Balls in 2026 and a 2025 birthday ceremony: a full film of each and the Shorts to go with it. Marine-led, so we know the ceremony.',
    emphasized: false,
  },
  {
    href: '/corporate/quinceaneras',
    label: 'TRADITION',
    title: 'Quinceañeras',
    description:
      'Cinema-grade quince films — Mass, court, vals, surprise dance, reception. Filmmakers who respect the tradition and the language.',
    emphasized: false,
  },
  {
    href: '/corporate/birthday-parties',
    label: 'MILESTONE',
    title: 'Birthday Parties',
    description:
      '30th, 40th, 50th, 60th. Surprise parties, themed receptions, private dinners. The toast captured clean. The night, remembered right.',
    emphasized: false,
  },
] as const;

const CORPORATE_TIERS = [
  ...PRICED_TIERS.map((tier) => ({
    label: tier.label,
    name: tier.name,
    price: formatPrice(tier.price),
    priceNote: 'starting',
    includes: [...tier.includes],
    highlighted: tier.highlighted ?? false,
  })),
  {
    label: 'FULL PRODUCTION',
    name: 'Full Production',
    price: 'Custom',
    priceNote: 'quoted',
    includes: [
      'Multi-day or multi-location shoots',
      'Full crew (DP + 2nd shooter + sound + drone)',
      'Pre-production + concept development',
      'Licensed music + custom color grade',
      'Case study-grade finish',
      'Rush delivery available',
    ],
  },
];

export default function CorporatePage() {
  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Corporate Video Production Dallas"
        description="Corporate video production, brand films, event video, and music videos in Dallas–Fort Worth."
        url="https://semperfimedia.llc/corporate"
      />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">FOR BUSINESSES</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Video that
              <br />
              moves the
              <br />
              mission.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted">
              Big-agency cinematic quality. Solo-creator loyalty. The niches where Semper Fi
              Media does its best work.
            </p>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 md:grid-cols-2">
            {NICHES.map((niche) => (
              <Link
                key={niche.href}
                href={niche.href}
                className={`group block border p-10 transition-colors ${
                  niche.emphasized
                    ? 'border-brass bg-texas-umber/25 hover:bg-texas-umber/40'
                    : 'border-bone/15 bg-black/40 hover:bg-black/70'
                }`}
              >
                <DataLabel className="mb-4">{niche.label}</DataLabel>
                <h2 className="font-serif text-3xl italic md:text-4xl">{niche.title}</h2>
                <p className="mt-4 text-bone-muted">{niche.description}</p>
                <DataLabel className="mt-6 transition-transform group-hover:translate-x-2">
                  EXPLORE →
                </DataLabel>
              </Link>
            ))}
          </div>
        </section>

        <section id="pricing" className="scroll-mt-32 border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel className="mb-3">CORPORATE &amp; BRAND FILMS · PRICING</DataLabel>
            <p className="mb-10 max-w-2xl text-bone-muted">
              Three tiers from half-day Spotlight brand films to full-production multi-day
              shoots. Every niche above plays inside this pricing — Mission &amp; Tactical,
              Small Business, Faith &amp; Community, Conventions, Quinceañeras, Birthdays all
              scope here. Music Videos and Session Capture have their own dedicated pricing
              pages, and studio setup or coaching visits are custom quoted.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {CORPORATE_TIERS.map((tier) => (
                <PricingTier key={tier.name} {...tier} href="/contact" />
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="/session-capture" variant="outline">
                Session Capture Pricing →
              </BrassButton>
              <BrassButton href="/corporate/music-videos" variant="outline">
                Music Video Pricing →
              </BrassButton>
              <BrassButton href="/corporate/trailer-editing" variant="outline">
                Trailer Editing Pricing →
              </BrassButton>
              <BrassButton href="/corporate/website-design" variant="outline">
                Website Design Pricing →
              </BrassButton>
              <BrassButton href="/film-production" variant="outline">
                Film Production Day Rates →
              </BrassButton>
            </div>
          </div>
        </section>

        <section className="border-t border-brass/15 bg-gunpowder px-6 py-16 text-center md:px-12 md:py-20">
          <h2 className="font-serif text-3xl italic md:text-4xl">
            Don&apos;t see your industry?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-bone-muted">
            We shoot for brands beyond the ones listed here. Book a discovery call and let&apos;s see if
            we&apos;re a fit.
          </p>
          <div className="mt-8 flex justify-center">
            <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

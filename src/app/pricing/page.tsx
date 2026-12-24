import type { Metadata } from 'next';
import { travelPolicySentence } from '@/lib/service-area';
import {
  WEDDING_TIERS,
  WEDDING_ADD_ONS,
  weddingStartingPrice,
  weddingTierSummary,
  weddingTierById,
  formatPrice,
  CONTENT_CREATION_ADD_ON_INCLUDES,
  CONTENT_CREATION_ALONE_PRICE,
  CONTENT_CREATION_INCLUDES,
  contentCreationAddOnPrice,
} from '@/lib/weddings';
import {
  WEBSITE_TIERS,
  HOSTING_MONTHLY,
  websiteStartingPrice,
  websiteTierSummary,
  websiteTierById,
} from '@/lib/website-design';
import {
  TRAILER_TIERS,
  SOURCE_CONDITIONS,
  trailerStartingPrice,
  trailerTierSummary,
  trailerTierById,
} from '@/lib/trailer-editing';
import { FILM_PRODUCTION_DAY_HOURS, FILM_PRODUCTION_TIERS, tierById, tierSummarySentence } from '@/lib/film-production';
import { SESSION_CAPTURE_BASE_HOURS, SESSION_CAPTURE_PRICE } from '@/lib/session-capture';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { PricingJumpNav } from '@/components/pricing/jump-nav';
import { OfferCatalogJsonLd } from '@/components/seo/structured-data';
import { PriceCalculator } from '@/components/pricing/price-calculator';
import { YouTubeEmbed } from '@/components/media/youtube-embed';
import {
  MONTHLY_PLANS,
  MONTHLY_PLAN_MINIMUM_MONTHS,
  monthlyPlanById,
  monthlyPlansStartingPrice,
  monthlyPlansSummary,
} from '@/lib/monthly-plans';
import { socialReelPack as reelPack } from '@/lib/social-reels';
import { YouTubeFacade } from '@/components/media/youtube-facade';
import { LeadFormSection } from '@/components/contact/lead-form-section';
import { FaqSection } from '@/components/seo/faq-section';
import { ViewContent } from '@/components/analytics/view-content';
import { revisionRoundsLabel } from '@/lib/revisions';
import { HOURLY_RATE } from '@/lib/hourly-rate';
import { SOCIAL_REEL_PRICE, SOCIAL_REEL_PACKS, socialReelLadderLabel } from '@/lib/social-reels';
import { corporateStartingPrice, corporateTierById, corporateTierPhrase } from '@/lib/corporate';
import { HALF_DAY_FAQ, HOURLY_FAQ, REVISIONS_FAQ, SHOOT_HOURS_FAQ, TRAVEL_FAQ } from '@/lib/event-faqs';
import { SPORTS_INCLUDES, SPORTS_PRICE } from '@/lib/sports';
import { LAUNCH_BUNDLES, bundlePartsLabel, bundleSavings } from '@/lib/bundles';
import { MUSIC_VIDEO_PRICE, musicVideoDeliveryLabel } from '@/lib/music-videos';
import { droneBundleSavings, dronePackageById, droneStartingPrice } from '@/lib/drone';

export const metadata: Metadata = {
  alternates: { canonical: '/pricing' },
  // The brand suffix would push it past what Google shows.
  title: { absolute: 'Dallas Videographer Cost & Video Production Pricing' },
  description:
    `What a videographer costs in Dallas: ${formatPrice(corporateStartingPrice())} for a half day, ${formatPrice(corporateTierById('brand-film').price)} for a full day, edit included. Published prices for events, weddings, music videos and more.`,
};

const SERVICE_OVERVIEW = [
  {
    id: 'weddings',
    label: 'CINEMA WEDDINGS',
    title: 'Wedding Films',
    startingPrice: formatPrice(weddingStartingPrice()),
    priceNote: `starting · ${WEDDING_TIERS.length} packages`,
    description: `Netflix-documentary-style wedding films. ${weddingTierSummary()}. Every tier includes music licensing, USB delivery, + free YouTube/Facebook premiere. Plus ${WEDDING_ADD_ONS.length} add-ons.`,
    href: '/weddings#pricing',
    linkLabel: 'See Wedding Pricing →',
  },
  {
    id: 'corporate',
    label: 'CORPORATE & BRAND FILMS',
    title: 'Corporate Video',
    startingPrice: formatPrice(corporateStartingPrice()),
    priceNote: 'starting · 3 tiers',
    description: `${corporateTierPhrase()}. Full Production is custom quoted. Covers every Corporate niche: Mission & Tactical, Small Business, Faith & Community, Conventions, Quinceañeras, Birthdays.`,
    href: '/corporate#pricing',
    linkLabel: 'See Corporate Pricing →',
  },
  {
    id: 'sports',
    label: 'GAMES & MATCHES',
    title: 'Sports Video',
    startingPrice: formatPrice(SPORTS_PRICE),
    priceNote: 'per game or event',
    description: `For teams, leagues, gyms, promoters and athletes. ${SPORTS_INCLUDES.join('. ')}.`,
    href: '/corporate/sports-videographer-dallas#cost',
    linkLabel: 'See Sports Pricing →',
  },
  {
    id: 'wedding-content',
    label: 'WEDDING REELS FOR SOCIAL',
    title: 'Wedding Content Creation',
    startingPrice: formatPrice(contentCreationAddOnPrice()),
    priceNote: `added to a wedding film · ${formatPrice(CONTENT_CREATION_ALONE_PRICE)} on its own`,
    description: `${formatPrice(CONTENT_CREATION_ALONE_PRICE)}: ${CONTENT_CREATION_INCLUDES.join('. ')}. ${formatPrice(contentCreationAddOnPrice())}: ${CONTENT_CREATION_ADD_ON_INCLUDES.join('. ')}. Or have ${reelPack(3).count} reels cut from your wedding film for ${formatPrice(reelPack(3).price)}.`,
    href: '/weddings/content-creator-dallas#cost',
    linkLabel: 'See Wedding Reels Pricing →',
  },
  {
    id: 'session-capture',
    label: 'CONFERENCE & KEYNOTE SPEAKERS',
    title: 'Session Capture',
    startingPrice: formatPrice(SESSION_CAPTURE_PRICE),
    priceNote: 'flat · 14-day delivery',
    description: 'One conference session, keynote, or panel recorded properly. Up to 2 hours onsite, 4K cinema camera, dual-redundant audio off the house sound board, slides cut in free. 6 add-ons including vertical social clips and a second camera angle.',
    href: '/session-capture',
    linkLabel: 'See Session Capture Pricing →',
  },
  {
    id: 'music-videos',
    label: 'MUSIC VIDEOS',
    title: 'Music Videos',
    startingPrice: formatPrice(MUSIC_VIDEO_PRICE),
    priceNote: `flat · ${musicVideoDeliveryLabel()}`,
    description: `Flat-rate music video package for indie and signed artists. Single-day shoot, 3-4 min finished video, color-graded to track mood, ${musicVideoDeliveryLabel()}. 9:16 social cutdowns + rush delivery add-ons.`,
    href: '/corporate/music-videos#pricing',
    linkLabel: 'See Music Video Pricing →',
  },
  {
    id: 'social-reels',
    label: 'SOCIAL MEDIA REELS',
    title: 'Social Reels',
    startingPrice: formatPrice(SOCIAL_REEL_PRICE),
    priceNote: `per reel · packs of ${SOCIAL_REEL_PACKS.map((p) => p.count).join(' and ')}`,
    description: `Vertical 9:16 reels for Instagram, TikTok, and YouTube Shorts, cut from footage you already have or added to any shoot. ${socialReelLadderLabel()}. The same rate applies to Session Capture clips and music-video cutdowns.`,
    href: '/social-reels#pricing',
    linkLabel: 'See Social Reel Pricing →',
  },
  {
    id: 'monthly-plans',
    label: 'MONTHLY PLANS',
    title: 'Monthly Video & Reels Plans',
    startingPrice: formatPrice(monthlyPlansStartingPrice()),
    priceNote: `per month · ${MONTHLY_PLANS.length} plans`,
    description: `One shoot day a month: hero videos, vertical reels and, on the upper plans, we run your accounts. ${monthlyPlansSummary()}.`,
    href: '/monthly-plans',
    linkLabel: 'See Monthly Plans →',
  },
  {
    id: 'trailer-editing',
    label: 'POST-PRODUCTION',
    title: 'Trailer Editing',
    startingPrice: formatPrice(trailerStartingPrice()),
    priceNote: `starting · ${TRAILER_TIERS.length} tiers + color matrix`,
    description: `Post-only trailer cuts for filmmakers. ${trailerTierSummary()}. Plus a ${SOURCE_CONDITIONS.length}-row Source Footage Condition color-work matrix from Dailies Pass to full Hero Grade.`,
    href: '/corporate/trailer-editing#tiers',
    linkLabel: 'See Trailer Editing Pricing →',
  },
  {
    id: 'drone',
    label: 'AERIAL',
    title: 'Drone & Aerial',
    startingPrice: formatPrice(droneStartingPrice()),
    priceNote: 'starting · 7–14 day delivery',
    description: `Owner-operated DJI aerials for roofing reports, real estate listings, brand-film exteriors, and event recaps. Drone Photo Package (${formatPrice(dronePackageById('photos').price)}), Cinematic Drone Video (${formatPrice(dronePackageById('video').price)}), or the Video + Photos bundle (${formatPrice(dronePackageById('bundle').price)} — saves ${formatPrice(droneBundleSavings())}).`,
    href: '/corporate/drone#pricing',
    linkLabel: 'See Drone Pricing →',
  },
  {
    id: 'website-design',
    label: 'DIGITAL PRESENCE',
    title: 'Website Design',
    startingPrice: formatPrice(websiteStartingPrice()),
    priceNote: `starting · ${WEBSITE_TIERS.length} Marine rank tiers`,
    description: `${websiteTierSummary()}. Custom HTML — never templates. Client-owned domains via Cloudflare, optional ${formatPrice(HOSTING_MONTHLY)}/mo managed hosting.`,
    href: '/corporate/website-design#tiers',
    linkLabel: 'See Website Design Pricing →',
  },
  {
    id: 'film-production',
    label: 'FILM PRODUCTION · DAY RATES',
    title: 'Crew-for-Hire',
    startingPrice: formatPrice(Math.min(...FILM_PRODUCTION_TIERS.map((t) => t.price))),
    priceNote: 'starting · 10-hour day',
    description: `DFW crew-for-hire day rates. ${tierSummarySentence()}. Plus à la carte crew rates, Sony cinema kits, lighting packages, logistics, and transparent production insurance pass-through.`,
    href: '/film-production#day-rates',
    linkLabel: 'See Film Production Pricing →',
  },
];

const BUNDLES = LAUNCH_BUNDLES.map((bundle) => ({
  name: bundle.name,
  items: bundlePartsLabel(bundle),
  price: formatPrice(bundle.price),
  savings: `Save ${formatPrice(bundleSavings(bundle))}`,
  note: bundle.note,
}));

const HOURLY = [
  {
    label: 'CONSULTING',
    name: 'Pre-Production',
    price: formatPrice(HOURLY_RATE),
    unit: '/ hour',
    note: 'Treatment writing, shot list development, location scouts, and pre-production meetings — billed hourly whether we\'re on Zoom or in person. This rate is for planning and editing time. Filming is priced by the package.',
  },
  {
    label: 'FULL RIGHTS',
    name: 'Raw Footage Buyout',
    price: '100%',
    unit: 'of project cost',
    note: 'Transfers all media rights of the raw files to you. Semper Fi Media retains no rights to the footage — priced to protect future creative reuse.',
  },
  {
    label: 'ADDITIONAL REVISIONS',
    name: 'Extra Rounds',
    price: formatPrice(HOURLY_RATE),
    unit: '/ hour',
    note: `Every package includes ${revisionRoundsLabel()}. Additional rounds are billed hourly. Most edits are tightened in under an hour.`,
  },
  {
    label: 'EXPEDITED',
    name: 'Rush Delivery',
    price: 'Quoted',
    unit: '',
    note: 'Need the cut faster than our standard 2–4 week turnaround? Tell us on the discovery call and we\'ll quote the rush premium up front.',
  },
];

const battleRhythm = monthlyPlanById('battle-rhythm');
const threeClips = reelPack(3);
const spotlight = corporateTierById('spotlight');

/** Worked examples under the calculator, built only from published prices. */
const EXAMPLES = [
  {
    title: 'A Forney roofer on Battle Rhythm',
    body: `${formatPrice(battleRhythm.price)} a month. Each month: one shoot of up to ${battleRhythm.shootHours} hours, ${battleRhythm.heroVideos} hero videos, ${battleRhythm.reels} reels and a photo drop, and we run your accounts (${battleRhythm.accountManagement?.split(',')[0]}). Forney is in our service area, so travel is included. The ${MONTHLY_PLAN_MINIMUM_MONTHS}-month minimum comes to ${formatPrice(battleRhythm.price * MONTHLY_PLAN_MINIMUM_MONTHS)}.`,
  },
  {
    title: 'A keynote speaker with Session Capture plus 3 clips',
    body: `${formatPrice(SESSION_CAPTURE_PRICE)} for the session (up to ${SESSION_CAPTURE_BASE_HOURS} hours on site, full talk in 4K) plus ${formatPrice(threeClips.price)} for ${threeClips.count} vertical clips. Total: ${formatPrice(SESSION_CAPTURE_PRICE + threeClips.price)}.`,
  },
  {
    title: 'A small-business brand film at the low end',
    body: `${spotlight.name}: ${formatPrice(spotlight.price)}. A half-day shoot with one cinematographer at a single location, cut into a 60–90 second film with ${revisionRoundsLabel().toLowerCase()}.`,
  },
];

/** YouTube Shorts where TJ explains one price each. Paste the links here when they're posted. */
const PRICE_SHORTS: { url: string; title: string }[] = [];

const PRICING_OFFERS = [
  { name: 'Essentials Wedding Package', description: '6 hours coverage, 4-5 min highlight film, drone, USB delivery', price: String(weddingTierById('essentials').price), url: '/weddings' },
  { name: 'Cinematic Wedding Package', description: '8 hours coverage, 2 shooters, 6-8 min highlight + ceremony cut', price: String(weddingTierById('cinematic').price), url: '/weddings' },
  { name: 'Heirloom Wedding Package', description: '10 hours coverage, full crew, Netflix-documentary-style story film', price: String(weddingTierById('heirloom').price), url: '/weddings' },
  { name: 'Spotlight Corporate Film', description: 'Half-day shoot, 60-90 second finished film', price: String(corporateTierById('spotlight').price), url: '/corporate' },
  { name: 'Brand Film', description: 'Full-day shoot, 2-3 minute film + social cutdowns', price: String(corporateTierById('brand-film').price), url: '/corporate' },
  { name: 'Sports Videography', description: SPORTS_INCLUDES.join(', '), price: String(SPORTS_PRICE), url: '/corporate/sports-videographer-dallas' },
  { name: 'Wedding Content Creation', description: CONTENT_CREATION_INCLUDES.join(', '), price: String(CONTENT_CREATION_ALONE_PRICE), url: '/weddings/content-creator-dallas' },
  { name: 'Wedding Content Creation, added to a wedding film', description: CONTENT_CREATION_ADD_ON_INCLUDES.join(', '), price: String(contentCreationAddOnPrice()), url: '/weddings/content-creator-dallas' },
  { name: 'Music Video', description: `Single-day shoot, 3-4 min music video, ${musicVideoDeliveryLabel()}`, price: String(MUSIC_VIDEO_PRICE), url: '/corporate/music-videos' },
  { name: 'Social Media Reel', description: 'One vertical 9:16 reel cut from existing footage', price: String(SOCIAL_REEL_PRICE), url: '/social-reels' },
  ...SOCIAL_REEL_PACKS.map((p) => ({ name: `Social Media Reels — ${p.count}-Pack`, description: `${p.count} vertical 9:16 reels cut from existing footage`, price: String(p.price), url: '/social-reels' })),
  ...MONTHLY_PLANS.map((p) => ({ name: `${p.name} Monthly Plan`, description: `${p.heroVideos} hero videos and ${p.reels} vertical reels a month from one shoot of up to ${p.shootHours} hours`, price: String(p.price), url: '/monthly-plans' })),
  { name: 'Session Capture', description: 'Conference session, keynote, or panel recording. 2 hours onsite, 4K cinema camera, dual-redundant board-feed audio, slides cut in, 14-day delivery', price: String(SESSION_CAPTURE_PRICE), url: '/session-capture' },
  { name: 'Solo Operator Day', description: '10-hour film production day, Sony cinema kit, DP + audio + lighting', price: String(tierById('solo').price), url: '/film-production' },
  { name: 'B-Cam Film Production Day', description: '10-hour dual-camera day, 2 operators + full Sony package', price: String(tierById('b-cam').price), url: '/film-production' },
  { name: 'Full Crew Film Production Day', description: '10-hour 4-person crew day (DP + AC + Sound + Gaffer) + full Sony cinema package', price: String(tierById('full-crew').price), url: '/film-production' },
  { name: 'Drone Photo Package', description: 'Edited aerial stills, owner-operated DJI kit, 7-14 day delivery', price: String(dronePackageById('photos').price), url: '/corporate/drone' },
  { name: 'Cinematic Drone Video', description: '1-2 minute finished aerial video, cinematic color grade, licensed music', price: String(dronePackageById('video').price), url: '/corporate/drone' },
  { name: 'Drone Video + Photos Bundle', description: 'Cinematic aerial video plus 15 edited stills and a best-of social carousel', price: String(dronePackageById('bundle').price), url: '/corporate/drone' },
  { name: 'Teaser Cut — Trailer Editing', description: 'Up to :30 teaser cut from client-provided footage, music sync, basic sound design', price: String(trailerTierById('teaser').price), url: '/corporate/trailer-editing' },
  { name: 'Trailer Cut — Trailer Editing', description: ':30–2:00 trailer, full sound design, motion graphics, licensed music sourcing', price: String(trailerTierById('trailer').price), url: '/corporate/trailer-editing' },
  { name: 'Premium Trailer — Festival-Ready', description: 'Feature-length source, custom title sequence, festival-ready delivery formats', price: String(trailerTierById('premium').price), url: '/corporate/trailer-editing' },
  { name: 'Mission Critical — Wix Custom HTML Website', description: '8-10 page Wix Studio build with custom HTML/CSS (never templates), 3-week turnaround', price: String(websiteTierById('mission-critical').price), url: '/corporate/website-design' },
  { name: 'Enlisted — Custom Portfolio Website', description: '7-10 page fully custom-coded site, GitHub + Railway, client-owned domain', price: String(websiteTierById('enlisted').price), url: '/corporate/website-design' },
  { name: 'Warrant Officer — Custom E-Commerce', description: 'Full custom e-commerce with Stripe, product configurators, 15+ pages', price: String(websiteTierById('warrant-officer').price), url: '/corporate/website-design' },
  { name: 'Commissioned — Enterprise Website', description: 'Next.js + Sanity CMS + Mux + multi-language, enterprise-grade custom build', price: String(websiteTierById('commissioned').price), url: '/corporate/website-design' },
  ...LAUNCH_BUNDLES.map((b) => ({ name: `${b.name} Bundle`, description: bundlePartsLabel(b), price: String(b.price), url: '/corporate/website-design' })),
];

const fullDay = corporateTierById('brand-film');

/** The short answer at the top of the page. The same sentence is the first FAQ. */
const COST_ANSWER = `At Semper Fi Media, a videographer in Dallas costs ${formatPrice(spotlight.price)} for a half day (up to 4 hours) or ${formatPrice(fullDay.price)} for a full day (up to 8 hours). Both prices include the edit and the finished film.`;

const COST_ROWS = [
  { what: 'Half-day shoot and finished film', price: formatPrice(spotlight.price), href: '/corporate#pricing' },
  { what: 'Full-day shoot and finished film', price: formatPrice(fullDay.price), href: '/corporate#pricing' },
  { what: `One conference talk, up to ${SESSION_CAPTURE_BASE_HOURS} hours`, price: formatPrice(SESSION_CAPTURE_PRICE), href: '/session-capture' },
  { what: 'Music video', price: `${formatPrice(MUSIC_VIDEO_PRICE)} flat`, href: '/corporate/music-videos#pricing' },
  { what: 'Wedding film', price: `from ${formatPrice(weddingStartingPrice())}`, href: '/weddings#pricing' },
  { what: 'One game or sports event', price: formatPrice(SPORTS_PRICE), href: '/corporate/sports-videographer-dallas#cost' },
  { what: 'Wedding reels for social', price: `from ${formatPrice(contentCreationAddOnPrice())}`, href: '/weddings/content-creator-dallas#cost' },
  { what: 'One vertical reel', price: formatPrice(SOCIAL_REEL_PRICE), href: '/social-reels#pricing' },
];

const COST_GUIDES = [
  { href: '/blog/wedding-videographer-cost-rockwall', label: 'Wedding videographer cost in Rockwall' },
  { href: '/blog/quinceanera-videographer-dallas-cost-guide', label: 'Quinceañera videographer cost in Dallas' },
  { href: '/blog/convention-recap-video-dallas-cost', label: 'Convention recap video cost in Dallas' },
];

const COST_FAQ = { q: 'How much does a videographer cost in Dallas?', a: COST_ANSWER };

const DAY_RATE_FAQ = {
  q: 'What is your videographer day rate?',
  a: `It depends on whether you need the edit. A full-day shoot with a finished film is ${formatPrice(fullDay.price)}. If you have your own editor and only need a camera operator for a production, a ${tierById('solo').name} is ${formatPrice(tierById('solo').price)} for ${FILM_PRODUCTION_DAY_HOURS} hours, filming only.`,
};

const JUMP_SECTIONS = [
  { id: 'calculator', label: 'Calculator' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'sports', label: 'Sports' },
  { id: 'session-capture', label: 'Sessions' },
  { id: 'music-videos', label: 'Music' },
  { id: 'social-reels', label: 'Reels' },
  { id: 'monthly-plans', label: 'Monthly' },
  { id: 'trailer-editing', label: 'Trailers' },
  { id: 'drone', label: 'Drone' },
  { id: 'website-design', label: 'Websites' },
  { id: 'film-production', label: 'Film Prod.' },
  { id: 'bundles', label: 'Bundles' },
  { id: 'hourly', label: 'Hourly' },
];

export default function PricingPage() {
  return (
    <>
      <ViewContent contentType="pricing" contentName="Pricing page" />
      <Nav />
      <OfferCatalogJsonLd offers={PRICING_OFFERS} />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">PRICING · FULL TRANSPARENCY</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              How much does a videographer cost in Dallas?
            </h1>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed text-bone">{COST_ANSWER}</p>
            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <ul className="border-t border-bone/15">
                  {COST_ROWS.map((row) => (
                    <li key={row.what} className="border-b border-bone/15">
                      <Link href={row.href} className="flex items-baseline justify-between gap-6 py-3 transition-colors hover:text-brass">
                        <span className="text-bone-muted">{row.what}</span>
                        <span className="whitespace-nowrap font-serif text-xl text-brass">{row.price}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-bone-muted">
                  No surprises. Just the work. Custom jobs are quoted before you book.
                </p>
              </div>
              <figure>
                <YouTubeFacade
                  id="MreAco_xS-k"
                  title="VMGR-234 Marine Corps Birthday Ball film"
                  alt="Marines at the VMGR-234 Marine Corps Birthday Ball in Fort Worth"
                />
                <figcaption className="mt-3 text-sm text-bone-subtle">
                  Recent work: the VMGR-234 Marine Corps Birthday Ball, Fort Worth, November 2026.
                </figcaption>
              </figure>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="#quote">Get my price</BrassButton>
              <BrassButton href="#calculator" variant="outline">Use the calculator</BrassButton>
            </div>
            <p className="mt-8 text-sm text-bone-muted">
              Cost guides:{' '}
              {COST_GUIDES.map((g, i) => (
                <span key={g.href}>
                  {i > 0 && ' · '}
                  <Link href={g.href} className="text-brass underline">{g.label}</Link>
                </span>
              ))}
            </p>
          </div>
        </section>

        <PricingJumpNav sections={JUMP_SECTIONS} />

        <section id="calculator" className="scroll-mt-32 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel as="h2" className="mb-3">PRICE CALCULATOR · NO EMAIL NEEDED</DataLabel>
            <p className="mb-10 max-w-2xl text-bone-muted">
              Pick a service and see the published price right away.
            </p>
            <PriceCalculator />
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {EXAMPLES.map((ex) => (
                <div key={ex.title} className="border border-bone/15 bg-gunpowder/80 p-6">
                  <h3 className="font-serif text-xl italic">{ex.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-muted">{ex.body}</p>
                </div>
              ))}
            </div>
            {PRICE_SHORTS.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PRICE_SHORTS.map((short) => (
                  <YouTubeEmbed key={short.url} url={short.url} title={short.title} />
                ))}
              </div>
            )}
          </div>
        </section>

        <LeadFormSection
          page="/pricing"
          service=""
          heading="Not sure which one fits?"
          body="Tell us what you are filming and when. We will point you to the right package, or quote it if it needs something custom. We reply within one business day."
        />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel as="h2" className="mb-3">SERVICES · JUMP TO FULL PRICING</DataLabel>
            <p className="mb-10 max-w-3xl text-bone-muted">
              Each service has its own dedicated pricing section on its service page. Faster
              loading, easier to share with a specific prospect, mobile-friendly — instead of
              scrolling past every niche to find yours.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {SERVICE_OVERVIEW.map((service) => (
                <Link
                  key={service.id}
                  href={service.href}
                  id={service.id}
                  className="group flex scroll-mt-32 flex-col border border-bone/15 bg-gunpowder/80 p-8 transition-colors hover:border-brass hover:bg-texas-umber/20"
                >
                  <DataLabel className="mb-3">{service.label}</DataLabel>
                  <h3 className="font-serif text-2xl italic">{service.title}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-serif text-4xl text-brass">{service.startingPrice}</span>
                    <span className="text-sm text-bone-subtle">{service.priceNote}</span>
                  </div>
                  <p className="mt-6 flex-1 text-sm leading-relaxed text-bone-muted">
                    {service.description}
                  </p>
                  <DataLabel className="mt-6 text-brass transition-transform group-hover:translate-x-2">
                    {service.linkLabel}
                  </DataLabel>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="bundles" className="scroll-mt-32 border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel as="h2" className="mb-3">BUNDLE PRICING · FILM + WEBSITE</DataLabel>
            <p className="mb-10 max-w-3xl text-bone-muted">
              Most small businesses need both a brand film AND a website. Bundle them and save.
              One decision, one vendor, one invoice.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {BUNDLES.map((bundle) => (
                <div key={bundle.name} className="flex flex-col border border-bone/15 bg-gunpowder/80 p-8">
                  <DataLabel className="mb-3">{bundle.savings}</DataLabel>
                  <h3 className="font-serif text-2xl italic">{bundle.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-serif text-4xl text-brass">{bundle.price}</span>
                    <span className="text-sm text-bone-subtle">bundled</span>
                  </div>
                  <p className="mt-4 text-xs text-bone-subtle uppercase tracking-wider">
                    {bundle.items}
                  </p>
                  <p className="mt-6 text-sm leading-relaxed text-bone-muted">{bundle.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="hourly" className="scroll-mt-32 border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel as="h2" className="mb-3">HOURLY SERVICES &amp; UNIVERSAL ADD-ONS</DataLabel>
            <p className="mb-10 max-w-2xl text-bone-muted">
              These apply across every service. Consulting for pre-production work, raw footage
              buyouts, extra revisions beyond the included rounds, and rush delivery.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {HOURLY.map((item) => (
                <div key={item.name} className="flex flex-col border border-bone/15 bg-gunpowder/80 p-8">
                  <DataLabel className="mb-3">{item.label}</DataLabel>
                  <h3 className="font-serif text-2xl italic">{item.name}</h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-serif text-4xl">{item.price}</span>
                    {item.unit && <span className="text-sm text-bone-subtle">{item.unit}</span>}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-bone-muted">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection
          eyebrow="PRICING FAQ"
          heading="How the half-day, full-day and hourly rates work."
          items={[COST_FAQ, HALF_DAY_FAQ, DAY_RATE_FAQ, HOURLY_FAQ, SHOOT_HOURS_FAQ, REVISIONS_FAQ, TRAVEL_FAQ]}
        />

        <section className="bg-black px-6 py-16 text-center md:px-12 md:py-20">
          <p className="text-sm text-bone-subtle">
            {travelPolicySentence()} Destination weddings quoted separately.
            Sales tax applied where required. Production insurance, COI certificates, and equipment
            coverage detailed on the <Link href="/film-production#insurance" className="text-brass underline hover:no-underline">Film Production page</Link>.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <BrassButton href="#quote">Get my price</BrassButton>
            <BrassButton href="/contact" variant="outline">Book a Discovery Call →</BrassButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

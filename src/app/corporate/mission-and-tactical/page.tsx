import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { ServingArea } from '@/components/seo/serving-area';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { HowItWorks } from '@/components/niche/how-it-works';
import { getCaseStudiesByCategory } from '@/sanity/queries';
import { corporateStartingPrice, corporateTierById, corporateTierPhrase, formatPrice } from '@/lib/corporate';
import { HALF_DAY_FAQ, REVISIONS_FAQ, TRAVEL_FAQ, corporateCostFaq } from '@/lib/event-faqs';
import { socialReelLadderLabel } from '@/lib/social-reels';

export const metadata: Metadata = {
  alternates: { canonical: '/corporate/mission-and-tactical' },
  title: 'Tactical Video Production Dallas — First Responders, Firearm Brands, Military',
  description:
    'Marine-led tactical video production in Dallas. Video and product photos on one shoot day for first responders, police, tactical gear and firearm brands.',
};

const spotlight = corporateTierById('spotlight');
const brandFilm = corporateTierById('brand-film');

const STILLS = [
  'Gear layouts and flat-lays',
  'Detail close-ups: optics, controls, stitching, finishes',
  'Hands-on and in-use frames with your talent',
];

const RELATED = [
  { href: '/corporate/conventions', label: 'Trade show or industry summit coverage' },
  { href: '/corporate/drone', label: 'Aerial footage of a range or facility' },
  { href: '/blog/marine-behind-the-camera-mission-tactical', label: 'Why Mission & Tactical video needs a Marine' },
];

const SET_RULES = [
  'No weapon is ever pointed at the camera or at a person.',
  'When a shot needs the muzzle near the lens or near a person, we use a blue gun or a cleared weapon with a chamber flag.',
  'Written permission from the range or location is in hand before the shoot, covering its media policy and its insurance requirements.',
  'The camera operator wears eye and ear protection whenever rounds are fired.',
  'Other people at the range stay out of frame unless they sign a release.',
];

const FAQS = [
  corporateCostFaq('tactical video production'),
  {
    q: 'Can you shoot product photos and video on the same day?',
    a: `Yes. One crew shoots the video and the product stills on the same shoot day, so the photos and the clips match. Send your shot list before the discovery call and we plan the day around it. Product stills are scoped and quoted with the shoot. Short vertical clips for Reels, TikTok and Shorts come with Brand Film and can be added to any shoot: ${socialReelLadderLabel()}.`,
  },
  {
    q: 'Do you work with firearm, tactical gear and body armor brands?',
    a: 'Yes. That is who this page is for: firearm brands, tactical gear and protective equipment makers, and tactical training and outdoor brands. The work is led by TJ Gutierrez, a United States Marine Corps veteran, so you do not have to explain the culture or the safety rules to the crew.',
  },
  {
    q: 'Can we put law-enforcement or military talent on camera?',
    a: 'Yes. Tell us on the discovery call who needs to be on camera and we plan the day around them. Releases are sorted out before the shoot, and nobody’s face is published without one. If officers or service members will appear in uniform, check their agency’s or branch’s rules on uniforms and insignia before the shoot date. We go over it on the discovery call.',
  },
  {
    q: 'Do we need a live-fire range for a product shoot?',
    a: 'Usually not. Layouts, detail close-ups and hands-on shots are filmed with no rounds fired. When a shoot calls for live fire, it happens at a range that has given written permission for filming, under that range’s rules.',
  },
  HALF_DAY_FAQ,
  TRAVEL_FAQ,
  {
    q: 'Who owns the footage and the photos?',
    a: 'You own the finished, edited video outright and can use it anywhere, forever. Raw footage stays with Semper Fi Media unless you buy it out; the raw footage buyout is listed on our pricing page. Usage terms for the product stills are written into your quote.',
  },
  REVISIONS_FAQ,
];

export default async function MissionAndTacticalPage() {
  const featured = await getCaseStudiesByCategory('tactical', 4);
  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Tactical Video Production Dallas"
        serviceType="Tactical video production and product photography"
        description="Marine-led video production for first responders, police agencies, firearm brands, defense contractors, and veteran-adjacent organizations in Dallas–Fort Worth. Video and product photos on one shoot day."
        url="https://semperfimedia.llc/corporate/mission-and-tactical"
      />
      <BreadcrumbJsonLd items={[
        { name: 'Home', href: '/' },
        { name: 'Corporate', href: '/corporate' },
        { name: 'Mission & Tactical', href: '/corporate/mission-and-tactical' },
      ]} />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">FLAGSHIP · MISSION &amp; TACTICAL</DataLabel>
            <h1 className="max-w-4xl font-serif text-4xl italic leading-[1.05] md:text-6xl">
              Tactical Video Production in Dallas–Fort Worth
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-brass md:text-3xl">
              If you serve the mission, we serve you.
            </p>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted">
              Brand films, commercial video and product photos for first responders, police
              agencies, firearm brands, tactical gear companies, defense contractors, and
              veteran-adjacent organizations across Dallas–Fort Worth. Built by a Marine
              who knows the culture — because you shouldn&apos;t have to explain it to your
              videographer.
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
              <BrassButton href="/contact">Book a Discovery Call</BrassButton>
              <BrassButton href="/pricing" variant="outline">
                See pricing
              </BrassButton>
            </div>
          </div>
        </section>

        <NicheFeaturedWork
          eyebrow="MISSION & TACTICAL WORK"
          heading="Recent mission-driven work."
          caseStudies={featured}
        />

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">PHOTO + VIDEO · ONE SHOOT DAY</DataLabel>
            <h2 className="font-serif text-3xl italic md:text-4xl">
              Product photos and video for tactical gear and firearm brands, shot on the same day.
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <h3 className="font-serif text-xl italic">One crew, one shoot day.</h3>
                <p className="mt-2 leading-relaxed text-bone-muted">
                  You do not need to book a tactical videographer and a separate product
                  photographer. One crew shoots the video and the product stills on the same
                  shoot day, so the photos and the clips match. Send us your shot list and we
                  plan the day around it on the discovery call.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl italic">Stills we can shoot on the day.</h3>
                <ul className="mt-2 space-y-3 text-bone-muted">
                  {STILLS.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="text-brass">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 leading-relaxed text-bone-muted">
                  Semper Fi Media is a video company, so product photography is shot alongside a
                  video shoot.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl italic">Half day or full day.</h3>
                <p className="mt-2 leading-relaxed text-bone-muted">
                  Shoot length follows the Corporate tiers. {spotlight.name}: {spotlight.includes[0]}.{' '}
                  {brandFilm.name}: {brandFilm.includes[0]}. Product stills are scoped and quoted with
                  the shoot on the discovery call.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-xl italic">Vertical clips for social.</h3>
                <p className="mt-2 leading-relaxed text-bone-muted">
                  Short vertical clips for Reels, TikTok and Shorts come with Brand Film and can be
                  added to any shoot at the published reel rate: {socialReelLadderLabel()}.
                </p>
              </div>
            </div>
            <p className="mt-10 text-bone-muted">Also on this site:</p>
            <ul className="mt-3 space-y-3 text-bone-muted">
              {RELATED.map((link) => (
                <li key={link.href} className="flex gap-3">
                  <span className="text-brass">›</span>
                  <Link href={link.href} className="text-brass underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <DataLabel className="mb-5">WHO WE WORK WITH</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                The tactical and mission-driven community.
              </h2>
              <ul className="mt-6 space-y-3 text-bone-muted">
                <li className="flex gap-3">
                  <span className="text-brass">›</span> Police departments and law enforcement
                  agencies (recruitment video, department highlights, K9 features)
                </li>
                <li className="flex gap-3">
                  <span className="text-brass">›</span> Fire departments and EMS organizations
                  (mission films, training documentation, fundraising videos)
                </li>
                <li className="flex gap-3">
                  <span className="text-brass">›</span> Firearm brands and 2A industry (product
                  launches, product photos, brand films, range day content)
                </li>
                <li className="flex gap-3">
                  <span className="text-brass">›</span> Defense contractors and military-adjacent
                  companies
                </li>
                <li className="flex gap-3">
                  <span className="text-brass">›</span> Veteran-owned businesses and veteran
                  charity organizations
                </li>
                <li className="flex gap-3">
                  <span className="text-brass">›</span> Tactical training, outdoor, and EDC brands,
                  plus tactical gear and protective equipment makers
                </li>
              </ul>
            </div>
            <div>
              <DataLabel className="mb-5">WHY A MARINE-LED STUDIO</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">Because context matters.</h2>
              <div className="mt-6 space-y-4 text-bone-muted leading-relaxed">
                <p>
                  Most videographers have never worn a uniform, handled a firearm professionally,
                  or stood at a retirement ceremony. We have.
                </p>
                <p>
                  That means your first-responder tribute doesn&apos;t feel like a stock-footage
                  brochure. Your firearm product launch doesn&apos;t get the tone wrong. Your
                  department recruitment video speaks to recruits the way a recruiter wishes they
                  could.
                </p>
                <p>
                  TJ is a United States Marine Corps veteran. Semper Fi Media is veteran-owned: he is
                  the founder and the owner. He brings operator-level respect to every
                  mission-driven project —{' '}
                  <em className="font-serif not-italic">Semper Fidelis</em>, always faithful, to
                  the people whose work we&apos;re honored to film.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl">
            <DataLabel className="mb-5">HOW WE RUN A SET WITH FIREARMS</DataLabel>
            <h2 className="font-serif text-3xl italic md:text-4xl">Range rules come first.</h2>
            <p className="mt-6 leading-relaxed text-bone-muted">
              Muzzle discipline is not negotiable. This is how our crew works on any set with a
              firearm on it.
            </p>
            <ul className="mt-6 space-y-3 text-bone-muted">
              {SET_RULES.map((rule) => (
                <li key={rule} className="flex gap-3">
                  <span className="text-brass">›</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed text-bone-muted">
              A product or gear shoot usually needs no live fire. Layouts, detail close-ups and
              hands-on shots are filmed with no rounds fired.
            </p>
          </div>
        </section>

        <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl">
            <DataLabel className="mb-5">★★★★★ · GOOGLE REVIEW</DataLabel>
            <blockquote className="font-serif text-3xl italic leading-snug md:text-4xl">
              &ldquo;T.J.&apos;s artistic eye and meticulous attention to detail truly set them
              apart. As a flooring company, we wanted to showcase our expert installation team as
              well as our charitable causes geared towards local military families and veterans in
              a way that would resonate with our clients, and T.J. delivered beyond our
              expectations.&rdquo;
            </blockquote>
            <DataLabel tone="muted" className="mt-6">
              FLOORING INSPIRATIONS · VETERAN CHARITY PROJECT
            </DataLabel>
          </div>
        </section>

        <HowItWorks
          discovery="Free, 30 minutes. You give us the product or the project, the shot list, the location and what the photos and video have to do. We tell you whether it is a half-day or a full-day shoot."
          shootDay="The crew arrives with camera, lights and audio, then walks the location and the safety rules with everyone on set. After that we work down the shot list, shooting the stills and the video for each setup before moving on."
        />

        <FaqSection
          eyebrow="TACTICAL VIDEO & PHOTO FAQ"
          heading="What clients ask a tactical videographer first."
          items={FAQS}
        />

        <ServingArea eventType="tactical video" />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-serif text-4xl italic md:text-5xl">Ready to brief the mission?</h2>
            <p className="mt-6 text-lg text-bone-muted">
              Free 30-minute discovery call. If we&apos;re a fit, we get to work. If we&apos;re
              not, I&apos;ll tell you who to call.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
              <BrassButton href={featured[0] ? `/work/${featured[0].slug.current}` : '/work'} variant="outline">
                See Tactical Work
              </BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

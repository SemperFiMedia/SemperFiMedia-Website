import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { ServiceJsonLd, BreadcrumbJsonLd } from '@/components/seo/structured-data';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { YouTubeVideoGrid } from '@/components/media/youtube-video-grid';
import { WICKED_WAYS_VIDEOS } from '@/lib/promos';
import { getCaseStudiesByCategory } from '@/sanity/queries';
import { revisionRoundsLabel, revisionRoundsPhrase } from '@/lib/revisions';
import {
  MUSIC_VIDEO_PRICE,
  MUSIC_VIDEO_DELIVERY_DAYS,
  MUSIC_VIDEO_ADDITIONAL_LOCATION,
  musicVideoPriceLabel,
  musicVideoDeliveryLabel,
  musicVideoRushLabel,
  musicVideoRushFee,
  formatPrice,
} from '@/lib/music-videos';
import { socialReelPack } from '@/lib/social-reels';

/** Music-video social cuts are the standard 5-reel pack. */
const SOCIAL_CUTS = socialReelPack(5);

export const metadata: Metadata = {
  alternates: { canonical: '/corporate/music-videos' },
  title: `Music Video Production Dallas — ${formatPrice(MUSIC_VIDEO_PRICE)} Flat, ${MUSIC_VIDEO_DELIVERY_DAYS}-Day Delivery`,
  description:
    `Dallas music video production for independent and signed artists. Single-day shoot, cinema-grade color, beat-matched edit, ${musicVideoDeliveryLabel()}. ${musicVideoPriceLabel()}. No mystery pricing, no agency markup.`,
};

const WHO = [
  'Independent and signed artists across hip-hop, R&B, country, rock, and Latin genres',
  'Labels and management teams launching single campaigns',
  'DFW venues commissioning performance/live-cut pieces',
  'Album visualizers, lyric videos, and performance B-roll packages',
  'Artists who need the music video AND the 5 vertical social cuts on the same budget',
];

const WHY = [
  {
    title: `Flat ${formatPrice(MUSIC_VIDEO_PRICE)} pricing.`,
    body: 'No agency markup. No per-location fees. Single-day shoot, single location, one cinematographer. What you pay is what you pay.',
  },
  {
    title: `${musicVideoDeliveryLabel()}.`,
    body: 'We know the release window matters. Your track is dated the day you schedule the shoot. The cut is in your hands in two weeks.',
  },
  {
    title: 'Cut with the algorithm in mind.',
    body: "Your 3-minute music video doesn't live on YouTube alone. We finish the hero cut and — for an add-on — deliver 9:16 vertical social reels cut to the same color treatment.",
  },
  {
    title: 'Genre fluency.',
    body: 'We shoot artists across every genre and treat each like its own visual language. Country gets cinema-blue golden-hour. Hip-hop gets orange-teal punch. Latin gets warmth and movement. No stock template.',
  },
];

export default async function MusicVideosPage() {
  const featured = await getCaseStudiesByCategory('music', 4);
  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Music Video Production Dallas"
        description={`Single-day cinematic music video production for independent and signed artists in Dallas–Fort Worth. ${musicVideoPriceLabel()} with ${musicVideoDeliveryLabel()}.`}
        url="https://semperfimedia.llc/corporate/music-videos"
      />
      <BreadcrumbJsonLd items={[
        { name: 'Home', href: '/' },
        { name: 'Corporate', href: '/corporate' },
        { name: 'Music Videos', href: '/corporate/music-videos' },
      ]} />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">SERVICE · MUSIC VIDEOS</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Your track
              <br />
              deserves
              <br />
              a film.
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-bone-muted">
              {musicVideoPriceLabel()}. Single-day shoot. {musicVideoDeliveryLabel()}. Cinema-grade color, beat-matched
              edit, licensed music, {revisionRoundsPhrase()}. The music video your track has been
              waiting for — without the label-budget price tag.
            </p>
            <p className="mt-4 text-bone-muted">
              Still looking for a place to film?{' '}
              <Link href="/corporate/music-videos/locations" className="text-brass underline">
                Dallas music video locations
              </Link>
              .
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="/contact">Book a music video</BrassButton>
              <BrassButton href="/pricing" variant="outline">
                See full pricing
              </BrassButton>
            </div>
          </div>
        </section>

        <NicheFeaturedWork
          eyebrow="MUSIC VIDEO WORK · DFW"
          heading="Recent music videos."
          caseStudies={featured}
        />

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-4">LIVE MUSIC · SIX FLAGS OVER TEXAS</DataLabel>
            <h2 className="mb-10 font-serif text-4xl italic leading-tight md:text-5xl">
              Wicked Ways, a Halestorm tribute band.
            </h2>
            <YouTubeVideoGrid videos={WICKED_WAYS_VIDEOS} />
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <DataLabel className="mb-5">WHO WE WORK WITH</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                Artists who take the release seriously.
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
              <DataLabel className="mb-5">WHY SEMPER FI FOR YOUR VIDEO</DataLabel>
              <h2 className="font-serif text-3xl italic md:text-4xl">
                Built for indie budgets, shot to look like label work.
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

        <section id="pricing" className="scroll-mt-32 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-3">PRICING · FLAT {formatPrice(MUSIC_VIDEO_PRICE)}</DataLabel>
            <p className="mb-10 max-w-2xl text-bone-muted">
              One tier, one flat rate. No agency markup, no per-location fees. The music video your
              track deserves, priced like an indie can afford.
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col border border-brass bg-texas-umber/25 p-8 md:col-span-2">
                <DataLabel className="mb-3">MUSIC VIDEO · FAST TURNAROUND</DataLabel>
                <h3 className="font-serif text-4xl italic">{formatPrice(MUSIC_VIDEO_PRICE)}</h3>
                <p className="mt-2 text-sm text-bone-subtle">flat · {musicVideoDeliveryLabel()}</p>
                <div className="mt-6 space-y-2 text-bone-muted">
                  <div className="flex gap-3"><span className="text-brass">›</span><span>Single-day shoot (up to 8 hours)</span></div>
                  <div className="flex gap-3"><span className="text-brass">›</span><span>1 cinematographer + drone (where permitted)</span></div>
                  <div className="flex gap-3"><span className="text-brass">›</span><span>Single location</span></div>
                  <div className="flex gap-3"><span className="text-brass">›</span><span>3–4 minute finished music video</span></div>
                  <div className="flex gap-3"><span className="text-brass">›</span><span>Color graded to track mood</span></div>
                  <div className="flex gap-3"><span className="text-brass">›</span><span>{revisionRoundsLabel()}</span></div>
                  <div className="flex gap-3"><span className="text-brass">›</span><span>{musicVideoDeliveryLabel()}</span></div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col border border-bone/15 bg-gunpowder/80 p-6">
                  <DataLabel className="mb-2">ADD-ON</DataLabel>
                  <h3 className="font-serif text-xl italic">9:16 Social Cuts</h3>
                  <div className="mt-2 font-serif text-2xl text-brass">{formatPrice(SOCIAL_CUTS.price)}</div>
                  <p className="mt-2 text-sm text-bone-muted">{SOCIAL_CUTS.count}× vertical cutdowns, color-matched.</p>
                </div>
                <div className="flex flex-col border border-bone/15 bg-gunpowder/80 p-6">
                  <DataLabel className="mb-2">ADD-ON</DataLabel>
                  <h3 className="font-serif text-xl italic">Additional Location</h3>
                  <div className="mt-2 font-serif text-2xl text-brass">{formatPrice(MUSIC_VIDEO_ADDITIONAL_LOCATION)}</div>
                  <p className="mt-2 text-sm text-bone-muted">Per location beyond the first.</p>
                </div>
                <div className="flex flex-col border border-bone/15 bg-gunpowder/80 p-6">
                  <DataLabel className="mb-2">ADD-ON</DataLabel>
                  <h3 className="font-serif text-xl italic">Rush Delivery</h3>
                  <div className="mt-2 font-serif text-2xl text-brass">{musicVideoRushLabel()}</div>
                  <p className="mt-2 text-sm text-bone-muted">Of the {formatPrice(MUSIC_VIDEO_PRICE)} package only ({formatPrice(musicVideoRushFee())}), never the add-ons. Faster than {MUSIC_VIDEO_DELIVERY_DAYS} days.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-serif text-4xl italic md:text-5xl">Release date locked in?</h2>
            <p className="mt-6 text-lg text-bone-muted">
              Free 30-minute discovery call. Tell us the track, the vision, and the deadline —
              we'll tell you whether we can make the window.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
              <BrassButton href="/work" variant="outline">
                See Music Video Work
              </BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { BreadcrumbJsonLd, ServiceJsonLd } from '@/components/seo/structured-data';
import { FaqSection } from '@/components/seo/faq-section';
import { LeadFormSection } from '@/components/contact/lead-form-section';
import { CinematicVideo } from '@/components/media/cinematic-video';
import { getAllTestimonials, getCaseStudiesByCategory } from '@/sanity/queries';
import { urlForImage } from '@/sanity/image';
import { TRAVEL_FAQ } from '@/lib/event-faqs';
import { socialReelPack } from '@/lib/social-reels';
import {
  CONTENT_CREATION_ADD_ON_INCLUDES,
  CONTENT_CREATION_ALONE_PRICE,
  CONTENT_CREATION_INCLUDES,
  contentCreationAddOnPrice,
  contentCreationPricePhrase,
  formatPrice,
  weddingStartingPrice,
} from '@/lib/weddings';

const PATH = '/weddings/content-creator-dallas';
const REEL_PACK = socialReelPack(3);
const FILM_SLUG = 'a-cinematic-wedding-trailer';
const FILM_FROM = formatPrice(weddingStartingPrice());

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: { absolute: 'Wedding Content Creator in Dallas | Semper Fi Media' },
  description:
    `Wedding content creator in Dallas, TX. 3 edited vertical reels, delivered within 7 days. ${contentCreationPricePhrase()}.`,
};

const COMPARE = [
  { label: 'Made for', reels: 'Your phone: Reels, TikTok and Stories', film: 'Your TV, and watching again years from now' },
  { label: 'Shape', reels: 'Vertical', film: 'Widescreen' },
  { label: 'Length', reels: '3 short, separate edits', film: 'One edited story of the whole day' },
  { label: 'Feel', reels: 'Casual and in the moment, like a friend filmed it', film: 'Cinema cameras, recorded vows and speeches, full color grade' },
  { label: 'Price', reels: contentCreationPricePhrase(), film: `Published packages from ${FILM_FROM}` },
];

const MOMENTS = [
  { title: 'Getting ready', body: 'The dress, the robes, the first look in the mirror.' },
  { title: 'The ceremony', body: 'The walk, the kiss and the exit, if your officiant and venue allow filming.' },
  { title: 'The party', body: 'The entrance, the first dance, the toasts and the dance floor.' },
  { title: 'Your ideas', body: 'Saved a trend or a sound? Send it before the day and we will plan for it.' },
];

const FAQS = [
  {
    q: 'What does a wedding content creator do?',
    a: 'They film your day for social media: short vertical videos for Reels, TikTok and Stories. With us, you get 3 edited vertical reels. It is separate from the photographer and from a wedding film.',
  },
  {
    q: 'How much does a wedding content creator cost in Dallas?',
    a: `At Semper Fi Media it is ${contentCreationPricePhrase()}. Both cover 6 hours and 3 edited vertical reels, delivered within 7 days. If you book our wedding film, you can also have ${REEL_PACK.count} reels cut from the film itself for ${formatPrice(REEL_PACK.price)}.`,
  },
  {
    q: `Why is the add-on ${formatPrice(contentCreationAddOnPrice())} when ${REEL_PACK.count} reels cut from the film are ${formatPrice(REEL_PACK.price)}?`,
    a: `The ${formatPrice(REEL_PACK.price)} reels are cut from your wedding film. The ${formatPrice(contentCreationAddOnPrice())} add-on puts an additional shooter at your wedding, filming vertical for 6 hours, and the ${REEL_PACK.count} reels are made from that footage.`,
  },
  {
    q: 'How fast do we get the reels?',
    a: 'With content creation, booked on its own or added to a wedding film, all 3 edited reels are delivered within 7 days.',
  },
  {
    q: 'Is the raw footage included?',
    a: 'No. You get the 3 edited reels. Raw footage is a separate buyout, priced at 100% of the project cost, and it transfers all rights in the reels and the footage to you, including copyright and monetization.',
  },
  {
    q: 'Do I need this if I am already booking a wedding film?',
    a: 'Not always. A wedding film tells the story of the day, and some of our film packages already include a short teaser for social media. Vertical reels make sense if you want more to post, or if you do not want a full film.',
  },
  {
    q: 'Will it get in the way of our photographer?',
    a: 'It should not. Tell us who is shooting your photos and we will agree on the timeline and the key moments with them before the day.',
  },
  TRAVEL_FAQ,
];

function OptionCard({ name, price, includes }: { name: string; price: number; includes: readonly string[] }) {
  return (
    <div className="border border-bone/15 bg-gunpowder/80 p-8">
      <h3 className="font-serif text-2xl italic">{name}</h3>
      <p className="mt-3 font-serif text-4xl text-brass">{formatPrice(price)}</p>
      <ul className="mt-6 space-y-2 text-bone-muted">
        {includes.map((line) => (
          <li key={line} className="flex gap-3">
            <span className="text-brass">›</span>
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function WeddingContentCreatorDallasPage() {
  const [testimonials, weddings] = await Promise.all([
    getAllTestimonials(),
    getCaseStudiesByCategory('wedding', 10),
  ]);
  const film = weddings.find((w) => w.slug.current === FILM_SLUG);
  const review = testimonials.find((t) => t.source === 'Google' && t.author === 'Sabrina Weddles');

  return (
    <>
      <Nav />
      <ServiceJsonLd
        name="Wedding Content Creator in Dallas"
        serviceType="Wedding content creation"
        description="Edited vertical wedding reels for Instagram, TikTok and Stories in Dallas–Fort Worth."
        url={`https://semperfimedia.llc${PATH}`}
        offers={[
          { name: 'On its own', description: CONTENT_CREATION_INCLUDES.join(', '), price: String(CONTENT_CREATION_ALONE_PRICE) },
          { name: 'Added to a wedding film', description: CONTENT_CREATION_ADD_ON_INCLUDES.join(', '), price: String(contentCreationAddOnPrice()) },
        ]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', href: '/' },
          { name: 'Weddings', href: '/weddings' },
          { name: 'Wedding Content Creator in Dallas', href: PATH },
        ]}
      />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">WEDDING REELS FOR SOCIAL · DALLAS–FORT WORTH</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Wedding Content Creator in Dallas
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-bone-muted">
              Edited vertical reels of your day for Instagram, TikTok and Stories, so you and your friends can
              put the phones down. {contentCreationPricePhrase()}.
            </p>
            {film?.muxPlaybackId && (
              <figure className="mt-10">
                <CinematicVideo
                  playbackId={film.muxPlaybackId}
                  title={film.title}
                  poster={film.poster ? urlForImage(film.poster)?.width(1600).height(900).url() : undefined}
                  className="rounded"
                />
                <figcaption className="mt-3 text-sm text-bone-subtle">
                  This is one of our wedding films, shot widescreen. It shows how we film a wedding.
                  It is not a sample of the vertical reels.
                </figcaption>
              </figure>
            )}
            <div className="mt-10 flex flex-wrap gap-4">
              <BrassButton href="#quote">Check my date</BrassButton>
              <BrassButton href="#compare" variant="outline">Reels or a film?</BrassButton>
            </div>
            {review && (
              <figure className="mt-12 max-w-3xl border-l-2 border-brass pl-6">
                <span className="text-brass" role="img" aria-label={`${review.rating ?? 5} out of 5 stars`}>
                  {'★'.repeat(review.rating ?? 5)}
                </span>
                <blockquote className="mt-2 text-bone-muted">&ldquo;{review.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-bone-subtle">{review.author}, Google review of a birthday film</figcaption>
              </figure>
            )}
          </div>
        </section>

        <LeadFormSection
          page={PATH}
          service="wedding"
          heading="Tell us about your day."
          body="The date, the venue and the moments you want to post is enough to start. We reply within one business day."
        />

        <section id="cost" className="scroll-mt-24 border-t border-brass/15 bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">WHAT IT COSTS AND WHAT YOU GET</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Booked on its own.</h2>
            <div className="mt-10 max-w-xl">
              <OptionCard name="Reels only, no wedding film" price={CONTENT_CREATION_ALONE_PRICE} includes={CONTENT_CREATION_INCLUDES} />
            </div>
            <h2 className="mt-16 font-serif text-4xl italic leading-tight md:text-5xl">Added to your wedding film.</h2>
            <p className="mt-6 max-w-2xl text-lg text-bone-muted">
              Two ways to get {REEL_PACK.count} reels. The difference is what they are made from.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <OptionCard name="Cut from your film" price={REEL_PACK.price} includes={[`${REEL_PACK.count} reels cut from your wedding film`]} />
              <OptionCard name="Filmed vertical on the day" price={contentCreationAddOnPrice()} includes={CONTENT_CREATION_ADD_ON_INCLUDES} />
            </div>
          </div>
        </section>

        <section id="compare" className="scroll-mt-24 border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">REELS OR A FILM</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Two different jobs.</h2>
            <dl className="mt-10 space-y-6">
              {COMPARE.map((row) => (
                <div key={row.label} className="grid grid-cols-1 gap-3 border-b border-bone/10 pb-6 md:grid-cols-[1fr_2fr_2fr] md:gap-8">
                  <dt className="font-serif text-xl italic">{row.label}</dt>
                  <dd className="text-bone-muted"><span className="block text-sm text-brass">Vertical reels</span>{row.reels}</dd>
                  <dd className="text-bone-muted"><span className="block text-sm text-brass">Wedding film</span>{row.film}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-bone-muted">
              Want the film?{' '}
              <Link href="/weddings" className="text-brass underline">See our wedding films and packages</Link>.
            </p>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">WHAT WE CAN FILM</DataLabel>
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">The parts you will want to post.</h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {MOMENTS.map((m) => (
                <div key={m.title} className="border border-bone/15 bg-gunpowder/80 p-6">
                  <h3 className="font-serif text-2xl italic leading-tight">{m.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-muted">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection eyebrow="WEDDING REELS FAQ" heading="Before you book." items={FAQS} />

        <section className="bg-gunpowder px-6 py-20 text-center md:px-12 md:py-24">
          <h2 className="font-serif text-4xl italic md:text-5xl">Have a wedding date?</h2>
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

import type { Metadata } from 'next';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { YouTubeVideoGrid } from '@/components/media/youtube-video-grid';
import { NicheFeaturedWork } from '@/components/niche/featured-work';
import { BreadcrumbJsonLd } from '@/components/seo/structured-data';
import { getCaseStudiesByCategory } from '@/sanity/queries';
import { SIX_FLAGS_PROMOS } from '@/lib/promos';

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: '/corporate/promos' },
  title: { absolute: 'Promos & Commercials | Semper Fi Media' },
  description:
    'Cinematic promo reels and commercials filmed in Dallas–Fort Worth by Semper Fi Media.',
};

export default async function PromosPage() {
  // Promo case studies (category "events"): each tile opens its own full page.
  const promoCaseStudies = await getCaseStudiesByCategory('events', 4, { newestFirst: true });

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Corporate', href: '/corporate' },
          { name: 'Promos & Commercials', href: '/corporate/promos' },
        ]}
      />
      <Nav />
      <main>
        <section className="bg-gradient-to-br from-gunpowder to-dusk-teal px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">CORPORATE · PROMOS</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Promos &amp; Commercials
            </h1>
            <p className="mt-6 max-w-xl text-lg text-bone-muted">
              Filmed and cut by hand in DaVinci Resolve. Dallas–Fort Worth.
            </p>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-4">SIX FLAGS OVER TEXAS · SPEC WORK</DataLabel>
            <h2 className="mb-10 font-serif text-4xl italic leading-tight md:text-5xl">
              Six Flags Over Texas promos.
            </h2>
            <YouTubeVideoGrid videos={SIX_FLAGS_PROMOS} />
          </div>
        </section>

        <NicheFeaturedWork
          eyebrow="FULL PROMO FILMS"
          heading="The longer cuts."
          caseStudies={promoCaseStudies}
        />

        <section className="bg-gunpowder px-6 py-20 text-center md:px-12 md:py-24">
          <p className="mb-6 font-serif text-2xl italic md:text-3xl">
            Own a park, a venue or a brand?
          </p>
          <BrassButton href="/contact">Book your shoot</BrassButton>
        </section>
      </main>
      <Footer />
    </>
  );
}

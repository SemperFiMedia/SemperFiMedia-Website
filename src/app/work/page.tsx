import type { Metadata } from 'next';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import Link from 'next/link';
import { DataLabel } from '@/components/primitives/data-label';
import { CaseStudyTile } from '@/components/home/case-study-tile';
import { getAllCaseStudies } from '@/sanity/queries';
import { ViewContent } from '@/components/analytics/view-content';

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: '/work' },
  title: 'Work — Films & Case Studies',
  description:
    'Selected films from Semper Fi Media. Corporate videos, cinema weddings, music videos, and tactical brand work across Dallas–Fort Worth.',
};

// Kept off this list at TJ's request. Their own pages stay live for direct links.
const HIDDEN_FROM_LIST = new Set(['whitley-model-reel', 'carissa-model-reel-fleming', 'carrie-model-reel']);

export default async function WorkPage() {
  const caseStudies = (await getAllCaseStudies()).filter((c) => !HIDDEN_FROM_LIST.has(c.slug.current));

  return (
    <>
      <ViewContent contentType="work_index" />
      <Nav />
      <main>
        <section className="bg-gradient-to-br from-gunpowder to-dusk-teal px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">ARCHIVE · ALL WORK</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              Selected Films.
            </h1>
            <Link
              href="/corporate/promos"
              className="data-label mt-8 inline-block text-brass underline-offset-4 hover:underline"
            >
              New: Promos &amp; Commercials →
            </Link>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            {caseStudies.length === 0 ? (
              <p className="text-center text-bone-subtle">New case studies landing soon.</p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {caseStudies.map((caseStudy, index) => (
                  <CaseStudyTile key={caseStudy._id} caseStudy={caseStudy} index={index} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

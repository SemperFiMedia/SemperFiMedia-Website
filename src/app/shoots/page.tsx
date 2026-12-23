import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { getRecentShoots } from '@/sanity/queries';
import { urlForImage } from '@/sanity/image';
import type { CaseStudyCategory } from '@/sanity/types';
import { MARINE_CORPS_BALLS } from '@/lib/marine-corps-balls';

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: '/shoots' },
  title: { absolute: 'Recent Shoots — What We\'ve Been Filming | Semper Fi Media' },
  description:
    'A live feed of recent Semper Fi Media projects across Dallas–Fort Worth — Marine Corps Balls, conventions, weddings, music videos, brand films, and more. Updated as we wrap each shoot.',
};

const CATEGORY_LABELS: Record<CaseStudyCategory, string> = {
  tactical: 'Mission & Tactical',
  faith: 'Faith & Community',
  'small-business': 'Small Business',
  music: 'Music Video',
  wedding: 'Wedding',
  'real-estate': 'Real Estate',
  drone: 'Drone / Aerial',
  'movie-production': 'Movie Production',
  'short-film': 'Short Film',
  documentary: 'Documentary',
  interview: 'Interview',
  events: 'Event',
  convention: 'Convention',
  birthday: 'Birthday Party',
  quinceanera: 'Quinceañera',
  social: 'Social Reel',
};

function formatMonth(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

type Shoot = {
  key: string;
  href: string;
  title: string;
  client: string;
  label: string;
  /** ISO date; only the month is shown. */
  date: string;
  summary?: string;
  poster: string | null;
};

/** The page covers this year's work. Older projects stay on /work and the service pages. */
const SHOWN_SINCE = '2026-01-01';

/** Posted to the site in 2026 but filmed in 2025, so not "recent shoots". */
const FILMED_EARLIER = new Set([
  '2025-texas-haunted-convention',
  'high-bar-roofing-from-the-sky',
  'high-bar-roofing-on-the-job',
  'michael-50th-birthday-reel',
]);

/** Where the date we posted the project isn't the month we filmed it. */
const FILMED_ON: Record<string, string> = {
  '2026-texas-haunters-convention': '2026-07-18T12:00:00.000Z',
};

/** The 2026 balls live in code, not Sanity. All three were in November; list order is display order. */
function ballShoots(): Shoot[] {
  return MARINE_CORPS_BALLS.filter((b) => b.when.endsWith('November 2026')).map((b) => ({
    key: b.slug,
    href: `/corporate/marine-corps-ball/${b.slug}`,
    title: b.name,
    client: b.where,
    label: 'Marine Corps Ball',
    date: '2026-11-30T12:00:00.000Z',
    summary: b.intro[0],
    poster: `https://i.ytimg.com/vi/${b.film.id}/hqdefault.jpg`,
  }));
}

export default async function ShootsPage() {
  const caseStudies = await getRecentShoots(40);
  const shoots: Shoot[] = [
    ...ballShoots(),
    ...caseStudies
      .filter((cs) => cs.publishedAt && cs.publishedAt >= SHOWN_SINCE && !FILMED_EARLIER.has(cs.slug.current))
      .map((cs) => ({
        key: cs._id,
        href: `/work/${cs.slug.current}`,
        title: cs.title,
        client: cs.client,
        label: CATEGORY_LABELS[cs.category],
        date: FILMED_ON[cs.slug.current] ?? cs.publishedAt!,
        summary: cs.summary,
        poster: cs.poster ? urlForImage(cs.poster)?.width(600).height(400).url() ?? null : null,
      })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

  // Group by month
  const grouped = new Map<string, Shoot[]>();
  for (const shoot of shoots) {
    const month = formatMonth(shoot.date);
    grouped.set(month, [...(grouped.get(month) ?? []), shoot]);
  }

  return (
    <>
      <Nav />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-24">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">RECENT SHOOTS · LIVE FEED</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">
              What we&apos;ve
              <br />
              been filming.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-muted md:text-xl">
              A running timeline of recent Semper Fi Media projects across Dallas–Fort Worth.
              Wraps as soon as we wrap. If you&apos;re a venue, planner, or vendor — this is
              the list to bookmark.
            </p>
          </div>
        </section>

        {grouped.size === 0 ? (
          <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-bone-muted">
                Recent work coming soon.{' '}
                <Link href="/work" className="text-brass underline">
                  See the full archive →
                </Link>
              </p>
            </div>
          </section>
        ) : (
          <section className="bg-black px-6 py-20 md:px-12 md:py-28">
            <div className="mx-auto max-w-[1200px]">
              {Array.from(grouped.entries()).map(([month, items]) => (
                <div key={month} className="mb-16 md:mb-24">
                  <DataLabel className="mb-6 text-brass">{month.toUpperCase()}</DataLabel>
                  <div className="space-y-6">
                    {items.map((shoot) => {
                      return (
                        <Link
                          key={shoot.key}
                          href={shoot.href}
                          className="group grid grid-cols-1 gap-6 border-l border-brass/20 pl-6 transition-colors hover:border-brass md:grid-cols-[200px_1fr] md:items-center md:pl-8"
                        >
                          {shoot.poster ? (
                            <div className="relative aspect-[3/2] overflow-hidden rounded">
                              <Image
                                src={shoot.poster}
                                alt={shoot.title}
                                fill
                                unoptimized={shoot.poster.startsWith('https://i.ytimg.com')}
                                sizes="(min-width: 768px) 200px, 100vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                          ) : (
                            <div className="aspect-[3/2] rounded bg-gradient-to-br from-dusk-teal to-texas-umber" />
                          )}
                          <div>
                            <DataLabel tone="muted" className="text-[10px]">
                              {shoot.label} · {formatMonth(shoot.date)}
                            </DataLabel>
                            <h3 className="mt-1 font-serif text-2xl italic leading-tight transition-colors group-hover:text-brass md:text-3xl">
                              {shoot.title}
                            </h3>
                            <p className="mt-1 text-sm text-bone-muted">{shoot.client}</p>
                            {shoot.summary && (
                              <p className="mt-3 text-sm leading-relaxed text-bone-muted line-clamp-2">
                                {shoot.summary}
                              </p>
                            )}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="bg-gradient-to-br from-texas-umber via-golden-hour to-bone px-6 py-20 text-gunpowder md:px-12 md:py-28">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">
              Want to be on this list?
            </h2>
            <p className="mt-6 text-lg" style={{ color: '#2a1a08' }}>
              Free 30-min discovery call. Always Faithful.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <BrassButton href="/contact">Book a Discovery Call →</BrassButton>
              <BrassButton href="/work" variant="outline">
                See Full Archive
              </BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

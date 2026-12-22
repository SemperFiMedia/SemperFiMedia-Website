import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { YouTubeFacade } from '@/components/media/youtube-facade';
import { BreadcrumbJsonLd, VideoJsonLd } from '@/components/seo/structured-data';
import { MARINE_CORPS_BALLS, getBall, publishedShorts } from '@/lib/marine-corps-balls';

// Scheduled Shorts appear on the page once YouTube publishes them.
export const revalidate = 3600;

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return MARINE_CORPS_BALLS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const ball = getBall((await params).slug);
  if (!ball) return {};
  return {
    alternates: { canonical: `/corporate/marine-corps-ball/${ball.slug}` },
    title: `${ball.shortUnit} Marine Corps Ball 2026 | 251st Birthday Film`,
    description: ball.metaDescription,
  };
}

export default async function BallPage({ params }: RouteProps) {
  const ball = getBall((await params).slug);
  if (!ball) notFound();
  const shorts = publishedShorts(ball);
  const upcoming = ball.shorts.length - shorts.length;
  const others = MARINE_CORPS_BALLS.filter((b) => b.slug !== ball.slug);

  return (
    <>
      <VideoJsonLd
        name={ball.film.title}
        description={ball.metaDescription}
        thumbnailUrl={`https://i.ytimg.com/vi/${ball.film.id}/hqdefault.jpg`}
        uploadDate={ball.film.publishAt}
        embedUrl={`https://www.youtube.com/embed/${ball.film.id}`}
        contentUrl={`https://www.youtube.com/watch?v=${ball.film.id}`}
        duration={ball.film.duration}
      />
      {shorts.map((s) => (
        <VideoJsonLd
          key={s.id}
          name={s.title}
          description={`${s.title}. A Short from the ${ball.unit} 251st Marine Corps Birthday Ball, filmed by Semper Fi Media.`}
          thumbnailUrl={`https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`}
          uploadDate={s.publishAt}
          embedUrl={`https://www.youtube.com/embed/${s.id}`}
          contentUrl={`https://www.youtube.com/shorts/${s.id}`}
        />
      ))}
      <BreadcrumbJsonLd
        items={[
          { name: 'Corporate', href: '/corporate' },
          { name: 'Marine Corps Ball', href: '/corporate/marine-corps-ball' },
          { name: ball.unit, href: `/corporate/marine-corps-ball/${ball.slug}` },
        ]}
      />
      <Nav />
      <main>
        <section className="bg-gradient-to-br from-gunpowder via-dusk-teal to-black px-6 pt-28 pb-16 md:px-12 md:pt-36 md:pb-20">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">
              <Link href="/corporate/marine-corps-ball" className="hover:text-bone">
                MARINE CORPS BALL
              </Link>{' '}
              · {ball.when.toUpperCase()} · {ball.where.toUpperCase()}
            </DataLabel>
            <h1 className="font-serif text-4xl italic leading-[0.95] md:text-6xl">
              {ball.unit} Marine Corps Birthday Ball
            </h1>
            <p className="mt-6 text-lg text-bone-muted">
              251st Marine Corps birthday · {ball.film.length} film ·{' '}
              {ball.shorts.length} {ball.shorts.length === 1 ? 'Short' : 'Shorts'}
            </p>
          </div>
        </section>

        <section className="bg-gunpowder px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <YouTubeFacade
              id={ball.film.id}
              title={ball.film.title}
              alt={`${ball.unit} Marine Corps Birthday Ball, filmed by Semper Fi Media`}
            />
            <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
              <div className="space-y-4 text-bone-muted">
                {ball.intro.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
              <div>
                <DataLabel className="mb-4">IN THE FILM</DataLabel>
                <ul className="space-y-3 text-bone-muted">
                  {ball.highlights.map((h) => (
                    <li key={h} className="border-l border-brass/40 pl-4">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {shorts.length > 0 && (
          <section className="bg-black px-6 py-16 md:px-12 md:py-20">
            <div className="mx-auto max-w-[1200px]">
              <DataLabel className="mb-4">ONE NIGHT · {ball.shorts.length} SHORTS</DataLabel>
              <h2 className="mb-4 font-serif text-4xl italic leading-tight md:text-5xl">
                {ball.shorts.length === 1
                  ? 'The vertical cut.'
                  : `${ball.shorts.length} Shorts from the same night.`}
              </h2>
              <p className="mb-10 max-w-2xl text-bone-muted">
                Every Short below was cut from the footage of this one ball, so the unit has
                something to post for weeks after the night.
                {upcoming > 0 && ` ${upcoming} more are scheduled to post on YouTube this week.`}
              </p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {shorts.map((s) => (
                  <article key={s.id}>
                    <YouTubeFacade id={s.id} title={s.title} alt={s.title} vertical />
                    <p className="mt-3 text-sm leading-snug text-bone-muted">{s.title}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="bg-gunpowder px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-6">MORE MARINE CORPS BALLS</DataLabel>
            <ul className="space-y-3">
              {others.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/corporate/marine-corps-ball/${b.slug}`}
                    className="font-serif text-2xl italic hover:text-brass"
                  >
                    {b.unit} Marine Corps Ball →
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-14 text-center">
              <p className="mb-6 font-serif text-2xl italic md:text-3xl">
                Planning your unit’s Marine Corps Ball?
              </p>
              <BrassButton href="/contact">Book your ball</BrassButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

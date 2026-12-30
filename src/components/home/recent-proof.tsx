import Link from 'next/link';
import { DataLabel } from '@/components/primitives/data-label';
import { SectionHeader } from '@/components/section-header/section-header';
import { MARINE_CORPS_BALLS } from '@/lib/marine-corps-balls';
import { urlForImage } from '@/sanity/image';
import type { CaseStudy } from '@/sanity/types';

const BALL_SLUGS = ['2nd-battalion-14th-marines-ball-2026', 'mag-41-marine-corps-ball-2026'];

const COPY = {
  en: {
    aria: 'Recent jobs',
    label: 'ON THE JOB · 2026',
    title: 'Trusted with the moment.',
    action: 'Events we film',
    ball: 'MARINE CORPS BALL',
    ballDetail: (length: string, shorts: number) =>
      `${length} film and ${shorts} Shorts from one night.`,
    conference: 'CONFERENCE',
    conferenceDetail: 'Conference coverage and interviews, cut into reels.',
  },
  es: {
    aria: 'Trabajos recientes',
    label: 'EN ACCIÓN · 2026',
    title: 'Nos confían sus grandes momentos.',
    action: 'Eventos (en inglés)',
    ball: 'BAILE DEL CUERPO DE MARINES',
    ballDetail: (length: string, shorts: number) =>
      `Película de ${length} y ${shorts} Shorts de una sola noche.`,
    conference: 'CONFERENCIA',
    conferenceDetail: 'Cobertura de la conferencia y entrevistas, editadas en reels.',
  },
};

export function RecentProof({
  vidSummit,
  lang = 'en',
}: {
  vidSummit: CaseStudy | null;
  lang?: 'en' | 'es';
}) {
  const copy = COPY[lang];
  const balls = MARINE_CORPS_BALLS.filter((b) => BALL_SLUGS.includes(b.slug)).map((b) => ({
    href: `/corporate/marine-corps-ball/${b.slug}`,
    image: `https://i.ytimg.com/vi/${b.film.id}/hqdefault.jpg`,
    label: `${b.shortUnit} · ${copy.ball}`,
    title: b.name,
    detail: copy.ballDetail(b.film.length, b.shorts.length),
  }));
  const vidSummitImage = vidSummit?.poster
    ? urlForImage(vidSummit.poster)?.width(960).height(540).url()
    : undefined;
  const jobs = [
    ...balls.slice(0, 1),
    ...(vidSummit && vidSummitImage
      ? [
          {
            href: `/work/${vidSummit.slug.current}`,
            image: vidSummitImage,
            label: `VIDSUMMIT 2026 · ${copy.conference}`,
            title: vidSummit.title,
            detail: copy.conferenceDetail,
          },
        ]
      : []),
    ...balls.slice(1),
  ];

  return (
    <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-28" aria-label={copy.aria}>
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          label={copy.label}
          title={copy.title}
          action={{ href: '/corporate/event-videographer-dallas', label: copy.action }}
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {jobs.map((job) => (
            <Link key={job.href} href={job.href} className="group block">
              <div className="relative aspect-video overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={job.image}
                  alt=""
                  loading="lazy"
                  width={480}
                  height={270}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <DataLabel className="mb-2 mt-5">{job.label}</DataLabel>
              <h3 className="font-serif text-2xl italic leading-tight">{job.title}</h3>
              <p className="mt-3 text-sm text-bone-muted">{job.detail}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

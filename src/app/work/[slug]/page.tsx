import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/types';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { DataLabel } from '@/components/primitives/data-label';
import { CinematicVideo } from '@/components/media/cinematic-video';
import { muxVerticalPoster, muxThumbnail } from '@/lib/mux-image';
import { YouTubeEmbed, extractYouTubeId } from '@/components/media/youtube-embed';
import { VideoJsonLd } from '@/components/seo/structured-data';
import { BrassButton } from '@/components/primitives/brass-button';
import { Reveal } from '@/components/primitives/reveal';
import { getCaseStudyBySlug, getAllCaseStudies } from '@/sanity/queries';
import { urlForImage } from '@/sanity/image';
import type { CaseStudyCategory } from '@/sanity/types';
import { ViewContent } from '@/components/analytics/view-content';

type RouteProps = { params: Promise<{ slug: string }> };

export const revalidate = 60;

const FILMMAKING = { href: '/filmmaking', label: 'More filmmaking work' };

// The service page each category links up to. 'events' feeds three service pages and 'real-estate' has none, so neither gets a button.
const SERVICE_PAGES: Partial<Record<CaseStudyCategory, { href: string; label: string }>> = {
  tactical: { href: '/corporate/mission-and-tactical', label: 'Mission & Tactical video production' },
  faith: { href: '/corporate/faith-and-community', label: 'Church & nonprofit video production' },
  'small-business': { href: '/corporate/small-business', label: 'Small business video production' },
  music: { href: '/corporate/music-videos', label: 'Music video production' },
  wedding: { href: '/weddings', label: 'Cinema wedding films' },
  drone: { href: '/corporate/drone', label: 'Drone photography & video' },
  'movie-production': FILMMAKING,
  'short-film': FILMMAKING,
  documentary: FILMMAKING,
  interview: FILMMAKING,
  convention: { href: '/corporate/conventions', label: 'Convention & conference coverage' },
  birthday: { href: '/corporate/birthday-parties', label: 'Birthday party videography' },
  quinceanera: { href: '/corporate/quinceaneras', label: 'Quinceañera videography' },
  social: { href: '/social-reels', label: 'Social media reels' },
};

export async function generateStaticParams() {
  const all = await getAllCaseStudies();
  return all.filter((cs) => !cs.isPlaceholder).map((cs) => ({ slug: cs.slug.current }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = await getCaseStudyBySlug(slug);
  if (!cs) return { title: 'Not Found' };
  const builder = cs.poster ? urlForImage(cs.poster) : null;
  return {
    alternates: { canonical: `/work/${slug}` },
    title: `${cs.title} — ${cs.client}`,
    description: cs.summary,
    openGraph: {
      title: cs.title,
      description: cs.summary,
      images: builder ? [builder.width(1200).height(630).url()] : [],
    },
  };
}

export default async function CaseStudyPage({ params }: RouteProps) {
  const { slug } = await params;
  const cs = await getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const builder = cs.poster ? urlForImage(cs.poster) : null;
  const posterUrl = builder ? builder.width(2400).url() : null;
  const body = Array.isArray(cs.body) ? (cs.body as PortableTextBlock[]) : null;
  const processNotes = Array.isArray(cs.processNotes)
    ? (cs.processNotes as PortableTextBlock[])
    : null;
  const bts = cs.behindTheScenes ?? [];
  const moreVideos = (cs.moreVideos ?? []).filter((v) => v.muxPlaybackId);
  // Social reels are shot 9:16; a landscape frame letterboxes them. Other
  // categories can opt in per case study (e.g. a convention covered in reels).
  const verticalMain = cs.category === 'social' || cs.videoAspect === 'vertical';
  const servicePage = SERVICE_PAGES[cs.category];

  /**
   * VideoObject markup, so case studies can earn video results rather than
   * plain links. Emitted only when there is a real video, thumbnail,
   * description and publish date — Google requires all four, and an invented
   * value would be worse than no markup.
   * The Mux frame is preferred over the Sanity poster because it is pulled from
   * the video itself, so it always matches the footage.
   */
  const youTubeId = cs.youtubeUrl ? extractYouTubeId(cs.youtubeUrl) : null;
  const videoThumb = cs.muxPlaybackId
    ? muxThumbnail(cs.muxPlaybackId, { width: 1280 })
    : posterUrl;
  const videoDescription = cs.summary;
  const videoSchema =
    cs.publishedAt && videoDescription && videoThumb && (youTubeId || cs.muxPlaybackId)
      ? {
          name: cs.title,
          description: videoDescription,
          thumbnailUrl: videoThumb,
          uploadDate: new Date(cs.publishedAt).toISOString(),
          ...(youTubeId
            ? { embedUrl: `https://www.youtube-nocookie.com/embed/${youTubeId}` }
            : { contentUrl: `https://stream.mux.com/${cs.muxPlaybackId}.m3u8` }),
        }
      : null;

  return (
    <>
      {videoSchema && <VideoJsonLd {...videoSchema} />}
      <ViewContent
        contentType="work_detail"
        contentIds={[slug]}
        contentName={cs.title}
      />
      <Nav />
      <main>
        <section className="bg-black px-6 pt-28 pb-10 md:px-12 md:pt-36">
          <div className="mx-auto max-w-[1200px]">
            <DataLabel className="mb-5">CASE STUDY · {cs.category.replace(/-/g, ' ').toUpperCase()}</DataLabel>
            <h1 className="font-serif text-5xl italic leading-[0.95] md:text-7xl">{cs.title}</h1>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <DataLabel tone="muted">{cs.client}</DataLabel>
              {bts.length > 0 && (
                <a
                  href={`/work/${cs.slug.current}/cinematic`}
                  className="inline-flex items-center gap-2 rounded border border-brass/40 bg-brass/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brass transition-colors hover:bg-brass hover:text-gunpowder"
                >
                  ▶ Watch Cinematic Edit
                </a>
              )}
            </div>
          </div>
        </section>

        {(cs.youtubeUrl || cs.muxPlaybackId) && (
          <section className="px-6 py-10 md:px-12">
            <div className="mx-auto max-w-[1200px]">
              {cs.youtubeUrl ? (
                <YouTubeEmbed url={cs.youtubeUrl} title={cs.title} />
              ) : cs.muxPlaybackId ? (
                <CinematicVideo
                  playbackId={cs.muxPlaybackId}
                  title={cs.title}
                  poster={
                    verticalMain
                      ? muxVerticalPoster(cs.muxPlaybackId)
                      : posterUrl ?? undefined
                  }
                  aspect={verticalMain ? 'vertical' : 'video'}
                  className={verticalMain ? 'mx-auto max-w-[420px]' : undefined}
                />
              ) : null}
            </div>
          </section>
        )}

        {moreVideos.map((v, i) => (
          <section
            key={v._key ?? i}
            className="border-t border-brass/15 bg-black px-6 py-14 md:px-12 md:py-20"
          >
            <div className="mx-auto max-w-[1200px]">
              <Reveal className="mb-8">
                {v.label && <DataLabel className="mb-3">{v.label}</DataLabel>}
                <h2 className="font-serif text-3xl italic md:text-4xl">{v.title}</h2>
                {v.caption && <p className="mt-3 max-w-[65ch] text-bone-muted">{v.caption}</p>}
              </Reveal>
              <CinematicVideo
                playbackId={v.muxPlaybackId}
                title={v.title}
                poster={
                  (v.poster && urlForImage(v.poster)?.width(1920).url()) ||
                  (v.aspect === 'vertical'
                    ? muxVerticalPoster(v.muxPlaybackId)
                    : muxThumbnail(v.muxPlaybackId, { width: 1920 }))
                }
                aspect={v.aspect === 'vertical' ? 'vertical' : 'video'}
                className={v.aspect === 'vertical' ? 'mx-auto max-w-[420px]' : undefined}
              />
            </div>
          </section>
        ))}

        {cs.summary && (
          <section className="bg-gunpowder px-6 py-16 md:px-12 md:py-24">
            <Reveal className="mx-auto max-w-[65ch] text-lg leading-relaxed text-bone-muted">
              <p>{cs.summary}</p>
            </Reveal>
          </section>
        )}

        {body && body.length > 0 && (
          <section className="bg-gunpowder px-6 py-16 md:px-12 md:py-20">
            <Reveal className="mx-auto max-w-[65ch] text-bone-muted leading-relaxed space-y-4">
              <PortableText value={body} />
            </Reveal>
          </section>
        )}

        {processNotes && processNotes.length > 0 && (
          <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
            <div className="mx-auto max-w-[1000px]">
              <Reveal className="mb-12">
                <DataLabel className="mb-4">PROCESS NOTES</DataLabel>
                <h2 className="font-serif text-3xl italic md:text-4xl">How we shot it.</h2>
              </Reveal>
              <Reveal className="prose prose-invert max-w-none text-bone-muted leading-relaxed [&_h3]:font-serif [&_h3]:italic [&_h3]:text-2xl [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-bone [&_p]:mb-4 [&_strong]:text-bone">
                <PortableText value={processNotes} />
              </Reveal>
            </div>
          </section>
        )}

        {bts.length > 0 && (
          <section className="bg-gunpowder px-6 py-20 md:px-12 md:py-24">
            <div className="mx-auto max-w-[1440px]">
              <Reveal className="mb-12">
                <DataLabel className="mb-4">
                  {cs.category === 'drone' ? 'AERIAL STILLS' : 'BEHIND THE SCENES'}
                </DataLabel>
                <h2 className="font-serif text-3xl italic md:text-4xl">
                  {cs.category === 'drone' ? 'Straight from the drone.' : 'On set, lit, and in the grind.'}
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {bts.map((img, i) => {
                  const b = urlForImage(img);
                  const src = b ? b.width(1200).height(800).url() : null;
                  if (!src) return null;
                  return (
                    <Reveal key={img._key ?? i} delay={i * 0.05} className="flex flex-col gap-2">
                      <div className="relative aspect-[3/2] overflow-hidden bg-black">
                        <Image
                          src={src}
                          alt={img.alt}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      {img.caption && (
                        <p className="text-xs text-bone-subtle">{img.caption}</p>
                      )}
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-brass/15 bg-black px-6 py-20 text-center md:px-12 md:py-24">
          <h2 className="font-serif text-4xl italic md:text-5xl">Want work like this?</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <BrassButton href="/contact">Book a Call</BrassButton>
            <BrassButton href="/work" variant="outline">
              See More Work
            </BrassButton>
            {servicePage && (
              <BrassButton href={servicePage.href} variant="outline">
                {servicePage.label}
              </BrassButton>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

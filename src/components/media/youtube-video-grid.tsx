import { YouTubeFacade } from '@/components/media/youtube-facade';
import { DataLabel } from '@/components/primitives/data-label';
import { VideoJsonLd } from '@/components/seo/structured-data';
import { VIDEOS_UPLOAD_DATE, type YouTubeVideo } from '@/lib/promos';
import { env } from '@/lib/env';

/** Click-to-play YouTube cards (2 across on desktop) with VideoObject markup per video. */
export function YouTubeVideoGrid({ videos }: { videos: YouTubeVideo[] }) {
  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      {videos.map((v) => (
        <article key={v.youtubeId}>
          <VideoJsonLd
            name={v.title}
            description={v.blurb}
            thumbnailUrl={v.poster ? `${env.siteUrl}${v.poster}` : `https://i.ytimg.com/vi/${v.youtubeId}/maxresdefault.jpg`}
            uploadDate={v.uploadDate ?? VIDEOS_UPLOAD_DATE}
            embedUrl={`https://www.youtube.com/embed/${v.youtubeId}`}
            contentUrl={`https://www.youtube.com/watch?v=${v.youtubeId}`}
            duration={v.duration}
          />
          <YouTubeFacade id={v.youtubeId} title={v.title} alt={v.alt} poster={v.poster} />
          <DataLabel className="mt-5 mb-2">{v.category}</DataLabel>
          <h3 className="font-serif text-2xl italic leading-tight md:text-3xl">{v.title}</h3>
          <p className="mt-3 text-bone-muted">{v.blurb}</p>
          {v.shortId && (
          <a
            href={`https://www.youtube.com/shorts/${v.shortId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="data-label mt-4 inline-block text-brass underline-offset-4 hover:underline"
          >
            Watch the vertical Short ↗
          </a>
          )}
        </article>
      ))}
    </div>
  );
}

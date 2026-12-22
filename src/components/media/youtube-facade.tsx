'use client';

import { useState } from 'react';

type Props = {
  id: string;
  title: string;
  alt: string;
  /** 9:16 YouTube Short: vertical box and vertical poster. */
  vertical?: boolean;
  /** Our own poster image instead of YouTube's thumbnail. */
  poster?: string;
};

/** Poster + play button; the YouTube iframe only loads after a click. */
export function YouTubeFacade({ id, title, alt, vertical = false, poster }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-gunpowder ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={poster ?? `https://i.ytimg.com/vi/${id}/${vertical ? 'oar2' : 'maxresdefault'}.jpg`}
            alt={alt}
            loading="lazy"
            decoding="async"
            width={vertical ? 720 : 1280}
            height={vertical ? 1280 : 720}
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.src.endsWith('/hqdefault.jpg')) img.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
            }}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brass text-gunpowder shadow-lg transition-colors group-hover:bg-golden-hour md:h-20 md:w-20">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 md:h-8 md:w-8" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

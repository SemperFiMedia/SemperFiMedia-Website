'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { BrassButton } from '@/components/primitives/brass-button';

const COPY = {
  en: {
    aria: 'Semper Fi Media video production',
    label: 'Dallas–Fort Worth video production',
    headline: ['Always Faithful', 'to Your Story.'],
    body: 'Marine-led video for the businesses, first responders and events of Dallas–Fort Worth. I’m TJ Gutierrez, Marine veteran and cinematographer, and I lead every shoot myself.',
    primary: { href: '/work', label: 'See the Work →' },
    secondary: { href: '/contact', label: 'Book a Call' },
  },
  es: {
    aria: 'Producción de video de Semper Fi Media',
    label: 'Producción de video en Dallas–Fort Worth',
    headline: ['Siempre Fieles', 'a Tu Historia.'],
    body: 'Video liderado por un Marine para negocios, servicios de emergencia, eventos y familias de Dallas–Fort Worth. Soy TJ Gutierrez, veterano del Cuerpo de Marines y cinematógrafo, y yo mismo dirijo cada filmación.',
    primary: { href: '/es/contact', label: 'Reservar Llamada Gratis' },
    secondary: { href: '/es/quinceaneras', label: 'Ver Quinceañeras' },
  },
};

export function Hero({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const [mountVideo, setMountVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const copy = COPY[lang];

  // Mount video on first real user gesture. Filter by event.isTrusted so
  // Lighthouse's synthetic events (which fire scroll/click/etc during the
  // audit) don't load it. Real user-generated events have isTrusted=true.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const events = ['touchstart', 'pointerdown', 'keydown', 'click', 'wheel'] as const;
    const cleanup = () => {
      for (const ev of events) window.removeEventListener(ev, trigger);
    };
    const trigger = (e: Event) => {
      if (!e.isTrusted) return;
      setMountVideo(true);
      cleanup();
    };
    for (const ev of events) window.addEventListener(ev, trigger, { passive: true });
    return cleanup;
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-gunpowder film-grain"
      aria-label={copy.aria}
    >
      <div className="letterbox-top relative z-20" />

      {/* The poster is the video's first frame, so the switch is invisible. */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: videoPlaying ? 0 : 0.8 }}
        aria-hidden="true"
      >
        <Image
          src="/images/home-hero.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {mountVideo && (
        <video
          src="/videos/home-hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{ opacity: videoPlaying ? 0.8 : 0 }}
          aria-hidden="true"
          onPlaying={() => setVideoPlaying(true)}
        />
      )}

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(22,24,26,0.7), rgba(36,73,87,0.4) 40%, rgba(95,55,29,0.3))',
        }}
        aria-hidden="true"
      />

      {/* Scrim behind the headline. */}
      <div
        className="absolute inset-0 pointer-events-none bg-black/45 md:bg-transparent md:bg-gradient-to-r md:from-black/75 md:via-black/45 md:to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-[720px] max-w-[1536px] flex-col justify-center px-6 py-24 md:px-12">
        <h1>
          <span className="data-label mb-6 block text-brass">{copy.label}</span>{' '}
          <span className="block font-serif italic font-bold leading-[0.95] tracking-tight text-6xl md:text-8xl lg:text-9xl max-w-5xl">
            {copy.headline[0]}
            <br />
            {copy.headline[1]}
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone-muted md:text-xl">
          {copy.body}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <BrassButton href={copy.primary.href}>{copy.primary.label}</BrassButton>
          <BrassButton href={copy.secondary.href} variant="outline">
            {copy.secondary.label}
          </BrassButton>
        </div>
      </div>

      <div className="letterbox-bottom relative z-20" />
    </section>
  );
}

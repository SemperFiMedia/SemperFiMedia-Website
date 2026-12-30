import Link from 'next/link';
import Image from 'next/image';
import { DataLabel } from '@/components/primitives/data-label';

const COPY = {
  en: {
    aria: 'Mission and Tactical flagship',
    label: 'FLAGSHIP · MISSION & TACTICAL',
    headline: ['If you serve', 'the mission,', 'we serve you.'],
    body: "Brand films and commercial work for first responders, police agencies, firearm brands, defense contractors, and veteran-adjacent organizations. Built by a Marine who knows the culture — because you shouldn't have to explain it to your videographer.",
    link: 'EXPLORE MISSION & TACTICAL →',
  },
  es: {
    aria: 'Especialidad: Mission and Tactical',
    label: 'ESPECIALIDAD · MISSION & TACTICAL',
    headline: ['Si tú sirves', 'a la misión,', 'te servimos a ti.'],
    body: 'Películas de marca y comerciales para servicios de emergencia, departamentos de policía, marcas de armas, contratistas de defensa y organizaciones de veteranos. Hechos por un Marine que conoce la cultura, para que no tengas que explicársela a tu videógrafo.',
    link: 'VER MISSION & TACTICAL (EN INGLÉS) →',
  },
};

export function FlagshipSpotlight({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  const copy = COPY[lang];
  return (
    <section
      className="relative overflow-hidden border-t border-brass/15 bg-gunpowder"
      aria-label={copy.aria}
    >
      <Image
        src="/images/mission-tactical.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-gunpowder via-gunpowder/85 to-gunpowder/20 pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-[1536px] px-6 py-24 md:px-12 md:py-32">
        <div className="max-w-3xl">
          <DataLabel className="mb-5">{copy.label}</DataLabel>
          <h2 className="font-serif text-5xl italic leading-[1.0] md:text-6xl lg:text-7xl">
            {copy.headline[0]}
            <br />
            {copy.headline[1]}
            <br />
            {copy.headline[2]}
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-muted">
            {copy.body}
          </p>
          <Link
            href="/corporate/mission-and-tactical"
            className="data-label mt-8 inline-block text-brass transition-transform hover:translate-x-2"
          >
            {copy.link}
          </Link>
        </div>
      </div>
    </section>
  );
}

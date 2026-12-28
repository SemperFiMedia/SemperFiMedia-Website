import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { env } from '@/lib/env';

const COPY = {
  en: {
    label: 'FIND US ON GOOGLE',
    heading: 'Based in Forney. Filming across Dallas-Fort Worth.',
    body: 'We come to you. Open our Google profile to read our reviews, see our hours or call.',
    button: 'Open our Google profile',
    title: 'Semper Fi Media on Google Maps',
  },
  es: {
    label: 'ENCUÉNTRANOS EN GOOGLE',
    heading: 'Con base en Forney. Filmamos en todo Dallas-Fort Worth.',
    body: 'Nosotros vamos a ti. Abre nuestro perfil de Google para leer reseñas, ver el horario o llamar.',
    button: 'Abrir nuestro perfil de Google',
    title: 'Semper Fi Media en Google Maps',
  },
} as const;

/** The map is the Business Profile itself (env.gbp.mapEmbedUrl), not an address search. */
export function GoogleProfileMap({ lang = 'en' }: { lang?: keyof typeof COPY }) {
  const t = COPY[lang];
  return (
    <section className="border-t border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <DataLabel className="mb-6">{t.label}</DataLabel>
          <h2 className="font-serif text-3xl italic md:text-4xl">{t.heading}</h2>
          <p className="mt-4 mb-8 text-bone-muted">{t.body}</p>
          <BrassButton href={env.gbp.profileUrl} variant="outline">
            {t.button}
          </BrassButton>
        </div>
        <iframe
          src={`${env.gbp.mapEmbedUrl}!5e0!3m2!1s${lang}!2sus`}
          title={t.title}
          className="h-[420px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}

import Link from 'next/link';
import { DataLabel } from '@/components/primitives/data-label';
import { corporateStartingPrice, formatPrice } from '@/lib/corporate';
import { REVISION_ROUNDS, revisionRoundsLabel } from '@/lib/revisions';

const ANSWERS = {
  en: [
    {
      label: 'PRICE',
      heading: `Business films from ${formatPrice(corporateStartingPrice())}`,
      body: 'Our prices are published, so you can plan a budget before you call.',
      href: '/pricing',
      link: 'See pricing',
    },
    {
      label: 'INSURANCE',
      heading: '$1M liability coverage available',
      body: 'Added per shoot day and passed through at cost. Additional-insured certificates are free, issued within 24 hours of booking.',
      href: '/film-production#insurance',
      link: 'See coverage',
    },
    {
      label: 'CHANGES',
      heading: revisionRoundsLabel(),
      body: 'Comment on a private review link by timecode, and we lock the cut together.',
      href: '/contact',
      link: 'Book a call',
    },
  ],
  es: [
    {
      label: 'PRECIO',
      heading: `Videos para negocios desde ${formatPrice(corporateStartingPrice())}`,
      body: 'Nuestros precios están publicados, para que planees tu presupuesto antes de llamar.',
      href: '/pricing',
      link: 'Ver precios (en inglés)',
    },
    {
      label: 'SEGURO',
      heading: 'Cobertura de responsabilidad civil de $1 millón disponible',
      body: 'Se agrega por día de filmación y se cobra al costo. Los certificados de asegurado adicional son gratis y se emiten dentro de las 24 horas siguientes a la reserva.',
      href: '/film-production#insurance',
      link: 'Ver cobertura (en inglés)',
    },
    {
      label: 'CAMBIOS',
      heading: `${REVISION_ROUNDS} rondas de revisiones`,
      body: 'Comenta en un enlace privado, en el segundo exacto del video, y cerramos la edición juntos.',
      href: '/es/contact',
      link: 'Reservar una llamada',
    },
  ],
};

export function StraightAnswers({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  return (
    <section
      className="border-y border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24"
      aria-label={lang === 'es' ? 'Precio, seguro y revisiones' : 'Pricing, insurance and revisions'}
    >
      <div className="mx-auto max-w-[1440px]">
        <h2 className="mb-12 font-serif text-4xl italic md:text-5xl">
          {lang === 'es' ? 'Primero, respuestas claras.' : 'Straight answers first.'}
        </h2>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {ANSWERS[lang].map((a) => (
            <div key={a.label}>
              <DataLabel className="mb-3">{a.label}</DataLabel>
              <h3 className="font-serif text-2xl italic leading-tight lg:text-3xl">{a.heading}</h3>
              <p className="mt-3 leading-relaxed text-bone-muted">{a.body}</p>
              <Link href={a.href} className="data-label mt-5 inline-block text-brass">
                {a.link} →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

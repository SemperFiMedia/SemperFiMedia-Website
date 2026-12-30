import { DataLabel } from '@/components/primitives/data-label';

const BEATS = {
  en: [
  {
    index: '001',
    heading: 'One Marine.',
    body: 'Marine Corps veteran. The founder answers every call.',
  },
  {
    index: '002',
    heading: 'One Point of Contact.',
    body: 'TJ leads every shoot, with the right crew for the job.',
  },
  { index: '003', heading: 'One Mission.', body: 'Tell your story with cinema-grade craft.' },
],
  es: [
    {
      index: '001',
      heading: 'Un Marine.',
      body: 'Veterano del Cuerpo de Marines. El fundador contesta cada llamada.',
    },
    {
      index: '002',
      heading: 'Un Solo Contacto.',
      body: 'TJ dirige cada filmación, con el personal adecuado para cada trabajo.',
    },
    { index: '003', heading: 'Una Misión.', body: 'Contar tu historia con calidad de cine.' },
  ],
};

export function PositioningStrip({ lang = 'en' }: { lang?: 'en' | 'es' }) {
  return (
    <section
      className="border-y border-brass/15 bg-gunpowder/90 px-6 py-16 md:px-12 md:py-20"
      aria-label={lang === 'es' ? 'Quiénes somos' : 'Brand positioning'}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 text-center md:grid-cols-3">
        {BEATS[lang].map((beat) => (
          <div key={beat.index}>
            <DataLabel className="mb-3">{beat.index}</DataLabel>
            <div className="font-serif text-3xl italic md:text-4xl">{beat.heading}</div>
            <p className="mt-2 text-sm text-bone-subtle">{beat.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

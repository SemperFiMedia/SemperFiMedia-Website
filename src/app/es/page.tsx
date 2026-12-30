import type { Metadata } from 'next';
import Link from 'next/link';
import { NavEs } from '@/components/nav/nav-es';
import { FooterEs } from '@/components/footer/footer-es';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { Hero } from '@/components/home/hero';
import { PositioningStrip } from '@/components/home/positioning-strip';
import { RecentProof } from '@/components/home/recent-proof';
import { FlagshipSpotlight } from '@/components/home/flagship-spotlight';
import { StraightAnswers } from '@/components/home/straight-answers';
import { getCaseStudyBySlug } from '@/sanity/queries';
import { formatPrice, weddingStartingPrice } from '@/lib/weddings';

export const metadata: Metadata = {
  title: { absolute: 'Producción de Video en Dallas–Fort Worth | Semper Fi Media' },
  description:
    'Producción de video en Dallas–Fort Worth liderada por un Marine: videos para negocios, eventos, bodas y quinceañeras. Precios publicados y calidad de cine.',
  alternates: {
    canonical: 'https://semperfimedia.llc/es',
    languages: {
      'en-US': 'https://semperfimedia.llc/',
      'es-US': 'https://semperfimedia.llc/es',
    },
  },
};

export const revalidate = 60;

export default async function EsHomePage() {
  const vidSummit = await getCaseStudyBySlug('vidsummit-2026').catch(() => null);

  return (
    <div lang="es">
      <NavEs />
      <main>
        <Hero lang="es" />
        <PositioningStrip lang="es" />
        <RecentProof vidSummit={vidSummit} lang="es" />
        <FlagshipSpotlight lang="es" />
        <StraightAnswers lang="es" />

        <section className="bg-black px-6 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1440px]">
            <DataLabel className="mb-4">NUESTROS SERVICIOS</DataLabel>
            <h2 className="mb-12 font-serif text-4xl italic leading-tight md:text-5xl">
              Cinematografía con propósito.
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <Link
                href="/es/quinceaneras"
                className="group block border-l border-brass/40 pl-6 transition-colors hover:border-brass"
              >
                <h3 className="font-serif text-xl italic transition-colors lg:text-2xl group-hover:text-brass">
                  Quinceañeras
                </h3>
                <p className="mt-3 text-bone-muted leading-relaxed">
                  La misa, el vals, el cambio de zapatos, el baile sorpresa. Filmadas con respeto
                  a la tradición y calidad de cine. Sirviendo a familias hispanas en todo DFW.
                </p>
                <span className="mt-4 inline-block text-sm font-medium uppercase tracking-wider text-brass">
                  Ver más →
                </span>
              </Link>
              <Link
                href="/es/weddings"
                className="group block border-l border-brass/40 pl-6 transition-colors hover:border-brass"
              >
                <h3 className="font-serif text-xl italic transition-colors lg:text-2xl group-hover:text-brass">
                  Bodas Cinematográficas
                </h3>
                <p className="mt-3 text-bone-muted leading-relaxed">
                  Tu día de boda filmado como un documental de Netflix. Cámaras de cine, momentos
                  reales, el día como realmente se vivió. Tres paquetes desde {formatPrice(weddingStartingPrice())}.
                </p>
                <span className="mt-4 inline-block text-sm font-medium uppercase tracking-wider text-brass">
                  Ver más →
                </span>
              </Link>
              <Link
                href="/es/about"
                className="group block border-l border-brass/40 pl-6 transition-colors hover:border-brass"
              >
                <h3 className="font-serif text-xl italic transition-colors lg:text-2xl group-hover:text-brass">
                  Sobre Nosotros
                </h3>
                <p className="mt-3 text-bone-muted leading-relaxed">
                  Conoce a TJ — veterano del Cuerpo de Marines de Estados Unidos, cinematógrafo y
                  fundador. Cinco principios marinos aplicados a cada filmación.
                </p>
                <span className="mt-4 inline-block text-sm font-medium uppercase tracking-wider text-brass">
                  Ver más →
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-texas-umber via-golden-hour to-bone px-6 py-20 text-gunpowder md:px-12 md:py-28">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className="font-serif text-4xl italic leading-tight md:text-6xl">
              Hablamos español.
              <br />
              Filmamos para tu familia.
            </h2>
            <p className="mt-6 text-lg" style={{ color: '#2a1a08' }}>
              Llamada de descubrimiento gratis de 30 minutos. Sin compromiso. Siempre Fieles.
            </p>
            <div className="mt-10">
              <BrassButton href="/es/contact">Reservar Llamada →</BrassButton>
            </div>
          </div>
        </section>
      </main>
      <FooterEs />
    </div>
  );
}

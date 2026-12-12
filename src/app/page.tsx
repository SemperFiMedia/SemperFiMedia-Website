import type { Metadata } from 'next';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { Hero } from '@/components/home/hero';
import { PositioningStrip } from '@/components/home/positioning-strip';
import { FeaturedWork } from '@/components/home/featured-work';
import { DualFunnel } from '@/components/home/dual-funnel';
import { FlagshipSpotlight } from '@/components/home/flagship-spotlight';
import { FounderStrip } from '@/components/home/founder-strip';
import { GoogleReviewsStrip } from '@/components/home/google-reviews-strip';
import { LogoWall } from '@/components/home/logo-wall';
import { CtaCloser } from '@/components/home/cta-closer';
import { SocialReelsPitch } from '@/components/home/social-reels-pitch';
import { FeaturedMusicVideo } from '@/components/home/featured-music-video';
import { ProcessSection } from '@/components/home/process-section';
import { FaqSection } from '@/components/home/faq-section';
import { Reveal } from '@/components/primitives/reveal';
import {
  getFeaturedCaseStudies,
  getAllTestimonials,
  getSocialReels,
  getHeroCaseStudy,
} from '@/sanity/queries';
import { urlForImage } from '@/sanity/image';

export const metadata: Metadata = {
  title: 'Dallas–Fort Worth Videographer & Video Production',
  description:
    'Hire TJ Gutierrez at Semper Fi Media for video production and social media content creation across Dallas–Fort Worth. Explore brand films, event recaps and reels.',
  alternates: {
    canonical: '/',
    languages: { 'en-US': '/', 'es-US': '/es' },
  },
};

export const revalidate = 60;

export default async function HomePage() {
  const [caseStudies, testimonials, socialReels, heroCs] = await Promise.all([
    getFeaturedCaseStudies(6),
    getAllTestimonials(),
    getSocialReels(3),
    getHeroCaseStudy(),
  ]);

  // Featured reviews lead; every Google review is counted.
  const googleReviews = testimonials
    .filter((t) => t.source === 'Google')
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  const heroPosterUrl = heroCs?.poster
    ? urlForImage(heroCs.poster)?.width(1920).height(1080).url() ?? undefined
    : undefined;

  return (
    <>
      <Nav />
      <main>
        <Hero muxPlaybackId={heroCs?.muxPlaybackId} posterUrl={heroPosterUrl} />
        <Reveal>
          <PositioningStrip />
        </Reveal>
        <Reveal>
          <FeaturedMusicVideo />
        </Reveal>
        {caseStudies.length > 0 && (
          <Reveal>
            <FeaturedWork caseStudies={caseStudies} />
          </Reveal>
        )}
        <Reveal>
          <DualFunnel />
        </Reveal>
        <SocialReelsPitch reels={socialReels} />
        <Reveal>
          <FlagshipSpotlight />
        </Reveal>
        <ProcessSection />
        <Reveal>
          <GoogleReviewsStrip reviews={googleReviews} />
        </Reveal>
        <Reveal>
          <LogoWall />
        </Reveal>
        <Reveal>
          <FounderStrip />
        </Reveal>
        <FaqSection />
        <Reveal>
          <CtaCloser />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}

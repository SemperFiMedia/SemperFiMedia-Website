import type { Metadata } from 'next';
import { Nav } from '@/components/nav/nav';
import { Footer } from '@/components/footer/footer';
import { Hero } from '@/components/home/hero';
import { PositioningStrip } from '@/components/home/positioning-strip';
import { FeaturedWork } from '@/components/home/featured-work';
import { DualFunnel } from '@/components/home/dual-funnel';
import { FlagshipSpotlight } from '@/components/home/flagship-spotlight';
import { FounderStrip } from '@/components/home/founder-strip';
import { TestimonialFeature } from '@/components/home/testimonial-feature';
import { LogoWall } from '@/components/home/logo-wall';
import { CtaCloser } from '@/components/home/cta-closer';
import { SocialReelsPitch } from '@/components/home/social-reels-pitch';
import { FeaturedMusicVideo } from '@/components/home/featured-music-video';
import { ProcessSection } from '@/components/home/process-section';
import { FaqSection } from '@/components/home/faq-section';
import { Reveal } from '@/components/primitives/reveal';
import {
  getFeaturedCaseStudies,
  getFeaturedTestimonials,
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
    getFeaturedTestimonials(),
    getSocialReels(3),
    getHeroCaseStudy(),
  ]);

  const featuredTestimonial = testimonials[0];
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
        {featuredTestimonial && (
          <Reveal>
            <TestimonialFeature testimonial={featuredTestimonial} />
          </Reveal>
        )}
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

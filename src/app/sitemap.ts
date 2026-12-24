import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { getAllCaseStudies, getAllBlogPosts, getAllReelReconReviews } from '@/sanity/queries';
import { MARINE_CORPS_BALLS } from '@/lib/marine-corps-balls';
import { BLOG_CATEGORY_SLUGS, blogCategoryHref } from '@/lib/blog-categories';

const STATIC_ROUTES = [
  '',
  '/work',
  '/corporate/promos',
  '/corporate',
  '/corporate/mission-and-tactical',
  '/corporate/music-videos',
  '/corporate/music-videos/locations',
  '/corporate/drone',
  '/corporate/trailer-editing',
  '/corporate/website-design',
  '/filmmaking',
  '/film-production',
  '/session-capture',
  '/corporate/small-business',
  '/corporate/faith-and-community',
  '/corporate/event-videographer-dallas',
  '/corporate/sports-videographer-dallas',
  '/corporate/conventions',
  '/corporate/quinceaneras',
  '/corporate/birthday-parties',
  '/corporate/dj-events',
  '/corporate/galas-and-fundraisers',
  '/corporate/marine-corps-ball',
  ...MARINE_CORPS_BALLS.map((b) => `/corporate/marine-corps-ball/${b.slug}`),
  '/corporate/talking-head-video',
  '/weddings',
  '/weddings/content-creator-dallas',
  '/social-reels',
  '/monthly-plans',
  '/social-reels/fleming-photos',
  '/pricing',
  '/about',
  '/contact',
  '/blog',
  ...BLOG_CATEGORY_SLUGS.map(blogCategoryHref),
  '/reel-recon',
  '/shoots',
  '/refer',
  '/privacy',
];

const SPANISH_ROUTES = [
  '/es',
  '/es/weddings',
  '/es/quinceaneras',
  '/es/about',
  '/es/contact',
];

// Without this the sitemap is frozen at build time, so posts published in
// Sanity stay out of it until the next deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cases, posts, reviews] = await Promise.all([
    getAllCaseStudies().then((cs) => cs.filter((c) => !c.isPlaceholder)),
    getAllBlogPosts(),
    getAllReelReconReviews(),
  ]);

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${env.siteUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const spanishEntries = SPANISH_ROUTES.map((route) => ({
    url: `${env.siteUrl}${route}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const caseEntries = cases.map((cs) => ({
    url: `${env.siteUrl}/work/${cs.slug.current}`,
    ...(cs.publishedAt && { lastModified: new Date(cs.publishedAt) }),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogEntries = posts.map((post) => ({
    url: `${env.siteUrl}/blog/${post.slug.current}`,
    ...(post.publishedAt && { lastModified: new Date(post.publishedAt) }),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const reelReconEntries = reviews.map((review) => ({
    url: `${env.siteUrl}/reel-recon/${review.slug.current}`,
    ...(review.publishedAt && { lastModified: new Date(review.publishedAt) }),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...spanishEntries, ...caseEntries, ...blogEntries, ...reelReconEntries];
}

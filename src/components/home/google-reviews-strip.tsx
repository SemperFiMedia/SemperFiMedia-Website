import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { env } from '@/lib/env';
import type { Testimonial } from '@/sanity/types';

type Props = {
  /** Every testimonial whose source is Google, quoted exactly as posted. */
  reviews: Testimonial[];
};

/**
 * Real Google reviews, entered by hand in Sanity (Testimonial, source "Google").
 * The count and average are of the reviews entered there, so every Google
 * review should be added for them to match the Google profile.
 * The count is deliberately not in the homepage title or meta description yet:
 * when TJ says it is ready, add it to `metadata` in src/app/page.tsx.
 */
export function GoogleReviewsStrip({ reviews }: Props) {
  if (reviews.length === 0) return null;
  const average = reviews.reduce((sum, r) => sum + (r.rating ?? 5), 0) / reviews.length;
  return (
    <section className="border-y border-brass/15 bg-black px-6 py-20 md:px-12 md:py-24" aria-label="Google reviews">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <DataLabel className="mb-3">GOOGLE REVIEWS</DataLabel>
            <p className="font-serif text-3xl italic md:text-4xl">
              <span className="text-brass">★ {average.toFixed(1)}</span> from {reviews.length} Google reviews
            </p>
          </div>
          <BrassButton href={env.gbp.reviewUrl} variant="outline">
            Leave us a review
          </BrassButton>
        </div>
        <ul className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
          {reviews.map((r) => (
            <li
              key={r._id}
              className="flex w-[85%] shrink-0 snap-start flex-col border border-bone/15 bg-gunpowder/80 p-8 md:w-auto"
            >
              <span className="text-brass" aria-label={`${r.rating ?? 5} out of 5 stars`}>
                {'★'.repeat(r.rating ?? 5)}
              </span>
              <blockquote className="mt-4 flex-1 text-bone-muted">&ldquo;{r.quote}&rdquo;</blockquote>
              <p className="mt-6 text-sm text-bone-subtle">
                {r.author}
                {r.reviewDate
                  ? ` · ${new Date(`${r.reviewDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}`
                  : ''}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

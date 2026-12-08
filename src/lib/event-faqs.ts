/**
 * FAQ answers the event service pages share. Each one is built from the
 * pricing modules, so a price, the travel list or the revision count changes
 * here automatically. The same text feeds the visible FAQ and FAQPage markup.
 */
import { corporateStartingPrice, corporateTierById, corporateTierPhrase, formatPrice } from '@/lib/corporate';
import { hourlyRateLabel } from '@/lib/hourly-rate';
import { revisionRoundsPhrase, revisionRoundsWord } from '@/lib/revisions';
import { SESSION_CAPTURE_BASE_HOURS, SESSION_CAPTURE_PRICE, sessionCaptureAddOnById } from '@/lib/session-capture';
import { travelPolicySentence } from '@/lib/service-area';

export type Faq = { q: string; a: string };

const spotlight = corporateTierById('spotlight');
const brandFilm = corporateTierById('brand-film');

/** The three rate questions leads ask in their own words: half-day, hourly, how many hours. */
export const HALF_DAY_FAQ: Faq = {
  q: 'What is your half-day rate?',
  a: `Our half-day package is ${spotlight.name} at ${formatPrice(spotlight.price)}. It includes: ${spotlight.includes.join(', ')}. For a full day, ${brandFilm.name} is ${formatPrice(brandFilm.price)} and includes: ${brandFilm.includes.join(', ')}. Both prices cover the shoot and the finished, edited film.`,
};

export const HOURLY_FAQ: Faq = {
  q: 'Do you have an hourly rate?',
  a: `For planning and editing time, yes: ${hourlyRateLabel()}. That covers pre-production work such as treatments, shot lists, location scouts and planning calls, plus revision rounds past the ${revisionRoundsWord()} every package includes. Filming time is not billed at that rate. A shoot is priced as a package, so you know the total before we film: ${corporateTierPhrase()}.`,
};

export const SHOOT_HOURS_FAQ: Faq = {
  q: 'How many hours is a half-day or full-day shoot?',
  // includes[0] is the shoot-length line of each tier in corporate.ts
  a: `${spotlight.name}: ${spotlight.includes[0]}. ${brandFilm.name}: ${brandFilm.includes[0]}. Session Capture (${formatPrice(SESSION_CAPTURE_PRICE)}, one conference talk or panel) covers up to ${SESSION_CAPTURE_BASE_HOURS} hours onsite, and each additional onsite hour is ${formatPrice(sessionCaptureAddOnById('extra-hours').price)}. Multi-day or multi-camera Corporate shoots are custom quoted after a free 30-minute discovery call.`,
};

/** "How much does <a quinceañera film> cost?" for work sold on the Corporate tiers. */
export function corporateCostFaq(what: string): Faq {
  return {
    q: `How much does ${what} cost?`,
    a: `It is delivered on our published Corporate tiers, from ${formatPrice(corporateStartingPrice())}: ${corporateTierPhrase()}. Multi-day or multi-camera jobs are custom quoted after a free 30-minute discovery call.`,
  };
}

export const TRAVEL_FAQ: Faq = {
  q: 'Do you charge for travel?',
  a: travelPolicySentence(),
};

export const BOOKING_FAQ: Faq = {
  q: 'How far ahead should we book?',
  a: 'As soon as you have a date. Spring and fall weekends fill first. The 30-minute discovery call is free whether or not you book.',
};

const REVISIONS_ANSWER = `You get a private Vidflow review link and comment right on the timeline. Every package includes ${revisionRoundsPhrase()}; extra rounds are billed at ${hourlyRateLabel()}.`;

export const REVISIONS_FAQ: Faq = { q: 'How do revisions work?', a: REVISIONS_ANSWER };

export const REVIEW_FAQ: Faq = {
  q: 'How fast do we get the video, and how do revisions work?',
  a: `Post-production takes 2–4 weeks for most event films, and rush delivery can be quoted. ${REVISIONS_ANSWER}`,
};

import { formatPrice } from '@/lib/utils';

/** Sports videography, per game or event. Approved by TJ 2026-12-23. */
export const SPORTS_PRICE = 750;
export const SPORTS_HOURS = 3;
export const SPORTS_DELIVERY_DAYS = 5;

export const SPORTS_INCLUDES = [
  `Up to ${SPORTS_HOURS} hours on site`,
  'One 60–90 second highlight film',
  'One vertical reel',
  `Delivered within ${SPORTS_DELIVERY_DAYS} days`,
] as const;

/** "$750 per game or event" */
export const SPORTS_PRICE_PHRASE = `${formatPrice(SPORTS_PRICE)} per game or event`;

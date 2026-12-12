/**
 * Monthly video and reels plans: the single source for every plan price.
 * Mirrors docs/playbook/16-social-reels-retainer-tiers.md and
 * 19-social-media-manager-offer.md in the workspace (Battle Rhythm moved to
 * $2,400 on 2026-11-15). /monthly-plans, /pricing and the calculator read here.
 */
import { formatPrice } from '@/lib/utils';

export type MonthlyPlanId = 'first-watch' | 'battle-rhythm' | 'full-deployment';

export type MonthlyPlan = {
  id: MonthlyPlanId;
  name: string;
  /** Monthly price in whole dollars. */
  price: number;
  /** What the same work costs bought one job at a time. Shown crossed out. */
  value: number;
  forWho: string;
  shootHours: number;
  heroVideos: number;
  reels: number;
  /** Photo drops a month; 0 = none. */
  photoDrops: number;
  /** null = content delivered, the client posts it. */
  accountManagement: string | null;
  deliveryDays: number;
  priorityScheduling: boolean;
  monthlyReport: boolean;
  priceLocked: boolean;
  bestValue?: boolean;
};

export const MONTHLY_PLANS: readonly MonthlyPlan[] = [
  {
    id: 'first-watch',
    name: 'First Watch',
    price: 1500,
    value: 1800,
    forWho: 'The owner who wants the content and will post it',
    shootHours: 3,
    heroVideos: 2,
    reels: 8,
    photoDrops: 0,
    accountManagement: null,
    deliveryDays: 14,
    priorityScheduling: false,
    monthlyReport: false,
    priceLocked: false,
  },
  {
    id: 'battle-rhythm',
    name: 'Battle Rhythm',
    price: 2400,
    value: 2650,
    forWho: 'The business that wants it handled',
    shootHours: 4,
    heroVideos: 3,
    reels: 12,
    photoDrops: 1,
    accountManagement: '3–4 posts a week, comment and DM replies, YouTube optimization',
    deliveryDays: 10,
    priorityScheduling: true,
    monthlyReport: false,
    priceLocked: false,
  },
  {
    id: 'full-deployment',
    name: 'Full Deployment',
    price: 3000,
    value: 3500,
    forWho: 'The business that wants to own its market',
    shootHours: 5,
    heroVideos: 4,
    reels: 16,
    photoDrops: 2,
    accountManagement: '5 posts a week, comment and DM replies, YouTube optimization',
    deliveryDays: 7,
    priorityScheduling: true,
    monthlyReport: true,
    priceLocked: true,
    bestValue: true,
  },
] as const;

/** Months a plan runs before it can be cancelled. */
export const MONTHLY_PLAN_MINIMUM_MONTHS = 3;

/** The free 30-Day Reels Plan signup page. null hides the line until the Mailchimp page exists. */
export const LEAD_MAGNET_URL: string | null = null;

export function monthlyPlanById(id: MonthlyPlanId): MonthlyPlan {
  const plan = MONTHLY_PLANS.find((p) => p.id === id);
  if (!plan) throw new Error(`No monthly plan ${id}`);
  return plan;
}

/** "$1,500/mo" */
export function monthlyPriceLabel(plan: MonthlyPlan): string {
  return `${formatPrice(plan.price)}/mo`;
}

/** "First Watch $1,500/mo · Battle Rhythm $2,400/mo · Full Deployment $3,000/mo" */
export function monthlyPlansSummary(): string {
  return MONTHLY_PLANS.map((p) => `${p.name} ${monthlyPriceLabel(p)}`).join(' · ');
}

export function monthlyPlansStartingPrice(): number {
  return Math.min(...MONTHLY_PLANS.map((p) => p.price));
}

export { formatPrice };

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn, formatPrice } from '@/lib/utils';
import { DataLabel } from '@/components/primitives/data-label';
import { BrassButton } from '@/components/primitives/brass-button';
import { MONTHLY_PLANS, monthlyPriceLabel } from '@/lib/monthly-plans';
import { CORPORATE_TYPICAL_RANGES, corporateStartingPrice } from '@/lib/corporate';
import {
  SESSION_CAPTURE_ADD_ONS,
  SESSION_CAPTURE_BASE_HOURS,
  SESSION_CAPTURE_PRICE,
  addOnPriceLabel,
} from '@/lib/session-capture';
import { SOCIAL_REEL_PRICE, SOCIAL_REEL_PACKS, socialReelPack } from '@/lib/social-reels';
import {
  MUSIC_VIDEO_ADDITIONAL_LOCATION,
  MUSIC_VIDEO_DELIVERY_DAYS,
  MUSIC_VIDEO_PRICE,
  musicVideoRushFee,
} from '@/lib/music-videos';
import { WEDDING_TIERS, weddingAddOnById, rawFootageDrivePrice } from '@/lib/weddings';
import { HOURLY_RATE } from '@/lib/hourly-rate';
import { MILEAGE_RATE_PHRASE, TRAVEL_INCLUDED_CITIES } from '@/lib/service-area';

const range = (min: number, max: number) => `${formatPrice(min)}–${formatPrice(max)}`;
const fivePack = socialReelPack(5);
const extraWeddingHour = weddingAddOnById('additional-hours');

// Short names for the calculator; the full names on /session-capture are longer.
const SESSION_ADD_ON_SHORT: Record<string, string> = {
  'second-camera': 'Second camera',
  'vertical-clips': 'Vertical clips',
  'extra-hours': 'Extra on-site hour',
  'rush-delivery': '5-day rush',
  'session-stills': 'Stills gallery',
  'panel-audio': 'Extra lavs for panels',
};

type Service = { id: string; label: string; lines: string[]; link?: { href: string; label: string } };

const SERVICES: Service[] = [
  {
    id: 'monthly',
    label: 'Monthly plan',
    lines: MONTHLY_PLANS.map((p) => `${p.name}: ${monthlyPriceLabel(p)}`),
    link: { href: '/monthly-plans', label: 'Compare the monthly plans' },
  },
  {
    id: 'corporate',
    label: 'Corporate or brand film',
    lines: [
      `From ${formatPrice(corporateStartingPrice())}`,
      ...CORPORATE_TYPICAL_RANGES.map((r) => `${r.label}: ${range(r.min, r.max)}`),
    ],
    link: { href: '/corporate#pricing', label: 'See corporate packages' },
  },
  {
    id: 'session',
    label: 'Session Capture (speakers, conferences)',
    lines: [
      `${formatPrice(SESSION_CAPTURE_PRICE)}: up to ${SESSION_CAPTURE_BASE_HOURS} hrs on site, one camera, full session in 4K, 14-day delivery`,
      ...SESSION_CAPTURE_ADD_ONS.map((a) => `${SESSION_ADD_ON_SHORT[a.id] ?? a.name}: ${addOnPriceLabel(a)}`),
    ],
    link: { href: '/session-capture', label: 'Build a Session Capture quote' },
  },
  {
    id: 'reels',
    label: 'Vertical reels from finished footage',
    lines: [
      `${formatPrice(SOCIAL_REEL_PRICE)} each`,
      ...SOCIAL_REEL_PACKS.map((p) => `${p.count} for ${formatPrice(p.price)}`),
    ],
    link: { href: '/social-reels', label: 'See reel examples' },
  },
  {
    id: 'music',
    label: 'Music video',
    lines: [
      `${formatPrice(MUSIC_VIDEO_PRICE)} flat, ${MUSIC_VIDEO_DELIVERY_DAYS}-day delivery`,
      `Extra location: ${formatPrice(MUSIC_VIDEO_ADDITIONAL_LOCATION)} each`,
      `${fivePack.count} social cuts: ${formatPrice(fivePack.price)}`,
      `Rush (only on request): ${formatPrice(musicVideoRushFee())}`,
    ],
    link: { href: '/corporate/music-videos#pricing', label: 'See music video details' },
  },
  {
    id: 'wedding',
    label: 'Wedding film',
    lines: [
      ...WEDDING_TIERS.map((t) => `${t.name}: ${formatPrice(t.price)}`),
      ...(extraWeddingHour ? [`Extra coverage hour: ${formatPrice(extraWeddingHour.price)}`] : []),
    ],
    link: { href: '/weddings#pricing', label: 'See wedding packages' },
  },
];

const OTHER_TOWN = 'Somewhere else';

export function PriceCalculator() {
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [town, setTown] = useState('');
  const service = SERVICES.find((s) => s.id === serviceId);
  const travelIncluded = (TRAVEL_INCLUDED_CITIES as readonly string[]).includes(town);

  return (
    <div className="border border-brass/40 bg-gunpowder/80 p-6 md:p-10">
      <DataLabel as="h3" className="mb-4">STEP 1 · PICK A SERVICE</DataLabel>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setServiceId(s.id)}
            aria-pressed={s.id === serviceId}
            className={cn(
              'border px-4 py-4 text-left text-sm transition-colors',
              s.id === serviceId ? 'border-brass bg-texas-umber/30 text-bone' : 'border-bone/15 text-bone-muted hover:border-brass'
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {service && (
          <div className="mt-8 border-t border-bone/15 pt-8">
            <p className="font-serif text-2xl italic">{service.label}</p>
            <ul className="mt-4 space-y-2 text-bone-muted">
              {service.lines.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="text-brass">›</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            {service.link && (
              <Link href={service.link.href} className="mt-4 inline-block text-sm text-brass underline hover:no-underline">
                {service.link.label}
              </Link>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 border-t border-bone/15 pt-8">
        <label htmlFor="calc-town" className="data-label mb-4 block">
          STEP 2 (OPTIONAL) · WHERE&apos;S THE SHOOT?
        </label>
        <select
          id="calc-town"
          value={town}
          onChange={(e) => setTown(e.target.value)}
          className="w-full border border-bone/15 bg-black px-4 py-3 text-bone sm:w-auto"
        >
          <option value="">Pick a town</option>
          {TRAVEL_INCLUDED_CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
          <option value={OTHER_TOWN}>{OTHER_TOWN}</option>
        </select>
        {town && (
          <p className="mt-3 text-bone-muted" aria-live="polite">
            {travelIncluded ? 'Travel included.' : `${MILEAGE_RATE_PHRASE}, quoted on the call.`}
          </p>
        )}
      </div>

      <ul className="mt-8 space-y-1 border-t border-bone/15 pt-8 text-sm text-bone-subtle">
        <li>Extra revision rounds: {formatPrice(HOURLY_RATE)}/hr.</li>
        <li>Raw footage drive: {formatPrice(rawFootageDrivePrice())}.</li>
        <li>No hidden fees.</li>
      </ul>

      <div className="mt-8">
        <BrassButton href="/contact">Book a 30-minute call</BrassButton>
      </div>
    </div>
  );
}

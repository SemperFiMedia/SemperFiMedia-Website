import { readConsentFromCookie } from '@/lib/analytics/consent';
import { readUtm } from '@/lib/analytics/utm';

export type LeadSource = { landingPage?: string; referrer?: string; utm?: string };

// Campaign tags only: gclid and fbclid are per-click ad IDs and stay out of the lead email.
const TAG_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

// shortcut: first page of this page load only, a reload or full-page link loses it; upgrade to a consent-gated sessionStorage record if emails often say "(not known)".
function firstPagePath(): string | undefined {
  try {
    const nav = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (!nav || nav.type === 'reload' || nav.type === 'back_forward') return undefined;
    return new URL(nav.name).pathname.slice(0, 200);
  } catch {
    return undefined;
  }
}

/** How the visitor found the site, for the inquiry email. Null without analytics consent. */
export function readLeadSource(): LeadSource | null {
  try {
    const consent = readConsentFromCookie();
    if (!consent.decided || !consent.analytics) return null;

    const source: LeadSource = {};
    const referrer = document.referrer ? new URL(document.referrer).hostname : 'none';
    // Own hostname = a full-page link inside the site: the real first page and source are gone.
    if (referrer !== window.location.hostname) {
      source.referrer = referrer.slice(0, 200);
      const landingPage = firstPagePath();
      if (landingPage) source.landingPage = landingPage;
    }
    const utm = readUtm();
    const tags = TAG_KEYS.filter((key) => utm[key])
      .map((key) => `${key.slice(4)}=${utm[key]}`)
      .join(', ');
    if (tags) source.utm = tags.slice(0, 300);
    return source;
  } catch {
    return null;
  }
}

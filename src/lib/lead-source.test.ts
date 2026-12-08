import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { CONSENT_COOKIE, rejectAll, writeConsentCookie } from '@/lib/analytics/consent';
import { persistUtm } from '@/lib/analytics/utm';
import { contactSchema } from '@/lib/contact-schema';
import { readLeadSource } from './lead-source';

const LANDING =
  'http://localhost:3000/corporate/mission-and-tactical?utm_source=google&gclid=abc#pricing';
const ANALYTICS_ON = { decided: true, analytics: true, ads: false };

function setReferrer(value: string) {
  Object.defineProperty(document, 'referrer', { configurable: true, value });
}

function setNavigation(value: unknown) {
  Object.defineProperty(performance, 'getEntriesByType', { configurable: true, value });
}

describe('readLeadSource', () => {
  beforeEach(() => {
    document.cookie = `${CONSENT_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = 'sfm_utm=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    sessionStorage.clear();
    setReferrer('https://www.google.com/');
    setNavigation(() => [{ name: LANDING, type: 'navigate' }]);
  });

  afterEach(() => {
    Reflect.deleteProperty(document, 'referrer');
    Reflect.deleteProperty(performance, 'getEntriesByType');
  });

  it('returns null when the visitor has made no cookie choice', () => {
    expect(readLeadSource()).toBeNull();
  });

  it('returns null after Reject all', () => {
    writeConsentCookie(rejectAll());
    expect(readLeadSource()).toBeNull();
  });

  it('returns null when ads are on but analytics is off', () => {
    writeConsentCookie({ decided: true, analytics: false, ads: true });
    expect(readLeadSource()).toBeNull();
  });

  it('with analytics on, returns the first page path, the referring hostname and the tags', () => {
    writeConsentCookie(ANALYTICS_ON);
    persistUtm({ utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'tactical' });
    const stored = [document.cookie, sessionStorage.length, localStorage.length];

    expect(readLeadSource()).toEqual({
      landingPage: '/corporate/mission-and-tactical',
      referrer: 'www.google.com',
      utm: 'source=google, medium=cpc, campaign=tactical',
    });
    // Reads only: no cookie or storage entry is added.
    expect([document.cookie, sessionStorage.length, localStorage.length]).toEqual(stored);
  });

  it('never includes a stored gclid or fbclid', () => {
    writeConsentCookie(ANALYTICS_ON);
    persistUtm({ utm_source: 'google', gclid: 'CLICK-ID-123', fbclid: 'CLICK-ID-456' });
    const source = readLeadSource();
    expect(source?.utm).toBe('source=google');
    expect(JSON.stringify(source)).not.toMatch(/clid|CLICK-ID/);
  });

  it.each(['reload', 'back_forward'])('drops the first page on a %s, keeps the referrer', (type) => {
    writeConsentCookie(ANALYTICS_ON);
    setNavigation(() => [{ name: 'http://localhost:3000/contact', type }]);
    expect(readLeadSource()).toEqual({ referrer: 'www.google.com' });
  });

  it('drops both when the referrer is a page of this site', () => {
    writeConsentCookie(ANALYTICS_ON);
    setReferrer('http://localhost:3000/corporate');
    expect(readLeadSource()).toEqual({});
  });

  it('reports an empty referrer as "none"', () => {
    writeConsentCookie(ANALYTICS_ON);
    setReferrer('');
    expect(readLeadSource()).toEqual({
      landingPage: '/corporate/mission-and-tactical',
      referrer: 'none',
    });
  });

  it('does not throw and still returns the referrer without performance.getEntriesByType', () => {
    writeConsentCookie(ANALYTICS_ON);
    setNavigation(undefined);
    expect(readLeadSource()).toEqual({ referrer: 'www.google.com' });
  });

  it('cuts long values to the lengths the contact schema accepts', () => {
    writeConsentCookie(ANALYTICS_ON);
    setNavigation(() => [{ name: `http://localhost:3000/${'a'.repeat(500)}`, type: 'navigate' }]);
    persistUtm({ utm_campaign: 'c'.repeat(500) });
    const source = readLeadSource();
    expect(source?.landingPage).toHaveLength(200);
    expect(source?.utm).toHaveLength(300);
    expect(contactSchema.shape.source.parse(source)).toEqual(source);
  });
});

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';

describe('talking-head video page', () => {
  // Owner's call: setup, coaching and clip jobs are quoted on a call, so this page shows no package price and no hourly rate.
  it('shows no package price or hourly rate', () => {
    const source = readFileSync(join(__dirname, 'page.tsx'), 'utf8');
    expect(source).not.toMatch(
      /formatPrice|corporateTierPhrase|corporateTierSummary|CORPORATE_TIERS|corporateStartingPrice|corporateCostFaq|hourlyRate|HOURLY_RATE|socialReelLadderLabel|HOURLY_FAQ|HALF_DAY_FAQ|REVISIONS_FAQ|REVIEW_FAQ|SHOOT_HOURS_FAQ|\.price\b|\$\d/,
    );
  });
});

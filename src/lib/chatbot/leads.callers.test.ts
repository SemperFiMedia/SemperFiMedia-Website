/**
 * captureLead() saves a lead, emails the owner, emails a thank-you to whatever
 * address it is given and sends a Telegram alert. Only the chat route calls it:
 * that route is rate-limited and only the chatbot decides when to call it.
 *
 * /api/notify (removed 2026-12-08) passed any request body straight in, with no
 * bot check or rate limit, so a script could send mail from our domain to anyone.
 *
 * If this fails: give the new caller looksLikeBot + checkRateLimit and no
 * thank-you email to a typed-in address before adding it here.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = join(__dirname, '..', '..');

describe('captureLead callers', () => {
  it('only the rate-limited chat route calls captureLead', () => {
    const callers = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
      .map((file) => file.replace(/\\/g, '/'))
      .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file))
      .filter((file) => file !== 'lib/chatbot/leads.ts')
      .filter((file) => readFileSync(join(SRC, file), 'utf8').includes('captureLead'));
    expect(callers).toEqual(['app/api/chat/route.ts']);
  });
});

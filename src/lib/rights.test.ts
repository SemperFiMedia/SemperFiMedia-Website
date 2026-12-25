import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f));

describe('footage rights', () => {
  it('no page tells a client they own the film', () => {
    const claim = /\b(you|clients?) own (the|your|every|each|all)( \w+,?){0,3} (film|video|edit|edits|reel|reels|file|footage|cut)\b|file you own/i;
    expect(files.filter((f) => claim.test(readFileSync(join('src', f), 'utf8')))).toEqual([]);
  });
});

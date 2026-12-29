import { expect, it } from 'vitest';
import { leadWith } from './blog-categories';

const posts = ['new', 'mid', 'old'].map((current) => ({ slug: { current } }));
const slugs = (list: typeof posts) => list.map((p) => p.slug.current);

it('puts named guides first, then the newest, without repeats', () => {
  expect(slugs(leadWith(posts, ['old', 'mid'], 3))).toEqual(['old', 'mid', 'new']);
});
it('falls back to the newest posts when a named guide is gone', () => {
  expect(slugs(leadWith(posts, ['deleted'], 2))).toEqual(['new', 'mid']);
});

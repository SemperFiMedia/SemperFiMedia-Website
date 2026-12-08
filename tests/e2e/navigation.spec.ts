import { test, expect } from '@playwright/test';

const ROUTES = [
  '/',
  '/work',
  '/corporate',
  '/corporate/mission-and-tactical',
  '/corporate/music-videos',
  '/corporate/small-business',
  '/corporate/talking-head-video',
  '/corporate/faith-and-community',
  '/corporate/conventions',
  '/corporate/quinceaneras',
  '/corporate/birthday-parties',
  '/weddings',
  '/session-capture',
  '/social-reels',
  '/about',
  '/pricing',
  '/contact',
];

for (const route of ROUTES) {
  test(`${route} loads with 200`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    // Service pages use an absolute title (the search phrase, no brand suffix), so only require a real title.
    await expect(page).toHaveTitle(/\S/);
  });
}

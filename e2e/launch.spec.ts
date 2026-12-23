import { gzipSync } from 'node:zlib';

import { expect, test } from '@playwright/test';

const JAVASCRIPT_LIMIT = 150_000;

test('link previews have a title, a description and an image', async ({ page, request }) => {
  await page.goto('/');
  const tag = (property: string) =>
    page.locator(`meta[property="${property}"]`).getAttribute('content');

  expect(await tag('og:title')).toBe('Jonas Jiunchetti, full stack developer');
  expect(await tag('og:description')).toBeTruthy();
  expect(await tag('og:url')).toBe('https://jonasjiunchetti.github.io/');

  const address = new URL((await tag('og:image'))!);
  expect(address.origin).toBe('https://jonasjiunchetti.github.io');
  const image = await request.get(address.pathname);
  expect(image.headers()['content-type']).toBe('image/png');
});

test('the first load stays under the JavaScript limit', async ({ page }) => {
  const scripts: Promise<Buffer>[] = [];
  page.on('response', (response) => {
    if (response.request().resourceType() === 'script') scripts.push(response.body());
  });
  await page.goto('/', { waitUntil: 'networkidle' });

  const files = await Promise.all(scripts);
  expect(files.length).toBeGreaterThan(0);
  const total = files.reduce((sum, file) => sum + gzipSync(file).length, 0);
  expect(total).toBeLessThanOrEqual(JAVASCRIPT_LIMIT);
});

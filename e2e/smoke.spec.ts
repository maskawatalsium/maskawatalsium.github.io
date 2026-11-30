import { expect, test } from '@playwright/test';

const pages = [
  ['/', /Maskawat Al Sium/],
  ['/research/', /Research/],
  ['/projects/', /Projects/],
  ['/projects/virtual-wind-tunnel/', /Wind Tunnel/],
  ['/education/', /Education/],
  ['/skills/', /Skills/],
  ['/contact/', /Contact/],
] as const;

for (const [path, title] of pages) {
  test(`${path} loads`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
  });
}

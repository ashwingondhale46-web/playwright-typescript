import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
 await page.goto('https://playwright.dev/', { waitUntil: 'domcontentloaded' });

// Click using a regex match so case differences or whitespace don't cause a failure
await page.getByRole('link', { name: /get started/i }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

import { test, expect } from '@playwright/test';

test.skip('verify page navigation methods', async ({ page }) => {
  await page.goto('https://google.com');
  await page.waitForTimeout(2000); 

  await page.goto('https://playwright.dev');
  await page.waitForTimeout(2000);

  await page.reload();
  await page.waitForTimeout(2000);

  await page.goBack();
  await page.waitForTimeout(2000);

  await page.goForward();
  await page.waitForTimeout(2000);

  const url = page.url();
  console.log("Current URL after navigation:", url);

  await expect(page).toHaveTitle(/Playwright/);
});


test.fail('has title with dynamic waits', async ({ page }) => {
  await page.goto('https://google.com');
  await page.waitForLoadState('load'); 

  await page.goto('https://playwright.dev');
  await page.waitForURL('https://playwright.dev');

  await page.reload();
  await page.waitForLoadState('networkidle');

  await page.goBack();
  await page.waitForURL(/google\.com/);

  await page.goForward();
  await page.waitForSelector('text=Get started');

  const url = page.url();
  console.log("Current URL after navigation:", url);
  await page.waitForTimeout(2000);

  await expect(page).toHaveTitle(/Playwright/);
});



test.fixme('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('Slow Test', async ({ page }) => {
  test.slow();
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('Only Test', async ({ page }) => {
  
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

// Conditionally skip a test
test('skip this test', async ({ page, browserName }) => {
  test.skip(browserName === 'firefox', 'Still working on it');
});


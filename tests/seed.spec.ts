import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    await page.goto('/?email=hawannaparth96@gmail.com&secret=qa');
  });
});

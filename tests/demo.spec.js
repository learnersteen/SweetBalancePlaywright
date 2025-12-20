import { test } from '@playwright/test';

test('demo copy prompt trigger', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('button').click();  // BAD LOCATOR
});
import { test, expect } from '@playwright/test';

test('debug', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: 'test-screenshots/debug.png' });
  console.log(await page.content());
});

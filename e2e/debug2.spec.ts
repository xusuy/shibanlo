import { test, expect } from '@playwright/test';

test('debug console', async ({ page }) => {
  page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(3000);
  
  const root = await page.$('#root');
  const innerHTML = await root?.innerHTML();
  console.log('ROOT HTML:', innerHTML?.slice(0, 500));
});

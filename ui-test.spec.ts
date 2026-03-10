import { test } from '@playwright/test';
test('new UI', async ({ page }) => {
  await page.goto('http://localhost:5175');
  await page.waitForLoadState('networkidle');
  
  // 添加一个任务
  await page.fill('input', '测试任务1');
  await page.click('button:has-text("低")');
  await page.click('button:has-text("添加")');
  await page.waitForTimeout(500);
  
  await page.fill('input', '测试任务2');
  await page.click('button:has-text("高")');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(500);
  
  await page.screenshot({ path: 'test-screenshots/new-ui.png', fullPage: true });
});

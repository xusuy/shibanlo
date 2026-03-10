import { test, expect } from '@playwright/test';

test('核心功能测试', async ({ page }) => {
  // 1. 打开应用
  await page.goto('http://localhost:5173');
  await page.waitForLoadState('networkidle');
  
  // 截图：初始状态
  await page.screenshot({ path: 'test-screenshots/01-initial.png' });
  
  // 2. 添加任务
  const input = page.locator('input[type="text"]');
  await input.fill('测试任务1');
  await input.press('Enter');
  await page.waitForTimeout(500);
  
  await input.fill('测试任务2');
  await input.press('Enter');
  await page.waitForTimeout(500);
  
  // 截图：添加任务后
  await page.screenshot({ path: 'test-screenshots/02-tasks-added.png' });
  
  // 3. 验证任务显示
  const tasks = page.locator('input[type="checkbox"]');
  await expect(tasks).toHaveCount(2);
  
  // 4. 完成任务（点击复选框）
  const checkbox = page.locator('input[type="checkbox"]').first();
  await checkbox.click();
  await page.waitForTimeout(1000);
  
  // 截图：完成任务后
  await page.screenshot({ path: 'test-screenshots/03-task-completed.png' });
  
  // 5. 测试深色模式切换
  const darkModeBtn = page.locator('button:has-text("🌙"), button:has-text("☀️")');
  if (await darkModeBtn.count() > 0) {
    await darkModeBtn.click();
    await page.waitForTimeout(500);
    
    // 截图：深色模式
    await page.screenshot({ path: 'test-screenshots/04-dark-mode.png' });
  }
  
  console.log('✅ 所有测试通过');
});

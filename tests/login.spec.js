import { test, expect } from '@playwright/test';
test('should login successfully', async ({ page }) => {
  await page.goto('https://www.instagram.com/accounts/login/?hl=en');
  await page.fill('input[name="email"]', 'Raunak@gmail.com');
  await page.fill('input[name="password"]', 'pedo18file');
  await page.click('button[type="submit"]');
  await expect(page.locator('text=Welcome, Raunak!')).toBeVisible();


});
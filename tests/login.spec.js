import { test, expect } from '@playwright/test';

test.only('This is a login page @smoke', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.pause();
  await page.locator('#username').click();
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').click();
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: /login/i }).click();
  await expect(page.locator('#flash')).toContainText(/.*you logged into a secure area!.*/i);
  await expect(page.locator('h4.subheader')).toContainText(/.*Welcome to the Secure Area.*/i);
  await page.locator('a.button.secondary.radius:has-text("Logout")').click();
  await page.getByLabel('Username').fill('11');
  await expect(page.getByLabel('Username')).toHaveValue('11');
  await page.pause();
});
import { test, expect } from '@playwright/test';

test('message box flow', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://community.cloud.automationanywhere.digital/#/login');

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USER_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.USER_PASSWORD);
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.locator('a[title="Automation"]').waitFor();
  await page.locator('a[title="Automation"]').click();

  await page.getByLabel('Create').click();
  await page.getByRole('button', { name: /Task Bot/ }).click();

  await page.getByRole('textbox', { name: 'Name' }).fill('bot');
  await page.getByRole('button', { name: /Create/ }).click();

  await page.getByPlaceholder('Search actions').fill('Message box');
  await page.keyboard.press('Enter');

  await page.waitForSelector('text=Message box', { timeout: 10000 });

  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
});
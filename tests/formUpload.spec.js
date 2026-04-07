import { test, expect } from '@playwright/test';

test('form flow', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://community.cloud.automationanywhere.digital/#/login');

  await page.getByRole('textbox', { name: 'Username' }).fill(process.env.USER_EMAIL);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.USER_PASSWORD);
  await page.getByRole('button', { name: 'Log in' }).click();

  await page.locator('a[title="Automation"]').waitFor();
  await page.locator('a[title="Automation"]').click();

  await page.getByRole('button', { name: 'Create' }).first().click();
  await page.getByRole('button', { name: /Form/ }).click();

  await page.getByRole('textbox', { name: 'Name' }).fill('form');
  await page.getByRole('button', { name: /Create/ }).click();

  await page.waitForTimeout(5000);

 

  
});
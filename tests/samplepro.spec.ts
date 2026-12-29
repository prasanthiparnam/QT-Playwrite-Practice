

import { test } from '@playwright/test';

test('Login Button', async ({ page }) => {
  await page.goto('https://your-application-url.com');

  await page.getByRole('button', { name: 'Login', exact: true }).click();
});



import { test, expect } from '@playwright/test';

test('login test', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click login
    await page.locator('#login-button').click();
    await page.pause();

    // Get page title
    let result = await page.locator('.title').innerText();

    if (result == 'Products') {
        console.log('Passes');
    }
    else {
        console.log('Failed');
    }

    await expect(page.locator('.title')).toHaveText('Products');
    //await page.pause();

});

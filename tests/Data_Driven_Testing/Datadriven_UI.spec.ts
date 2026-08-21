
import { test, expect } from '@playwright/test';
import loginData from './testdata/loginData.json';

for (const data of loginData) {

    test(`Login Test - ${data.username}`, async ({ page }) => {

        await page.goto('https://www.saucedemo.com');

        await page.locator('[data-test="username"]')
            .fill(data.username);

        await page.locator('[data-test="password"]')
            .fill(data.password);
        await page.waitForTimeout(8000)
        await page.locator('[data-test="login-button"]')
            .click();

        if (data.expectedResult === 'success') {

            await expect(page)
                .toHaveURL(/inventory/);

            await expect(
                page.locator('.title')
            ).toHaveText('Products');
        }
        else {

            await expect(
                page.locator('[data-test="error"]')
            ).toBeVisible();
        }
        
    });
}
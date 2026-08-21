import { test, expect } from '@playwright/test';

test("Perform paste operation", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const usernameField = page.getByPlaceholder("Username");
    const passwordField = page.getByPlaceholder("Password");

    await usernameField.fill("Vishnu");

    // Select All (Ctrl + A)
    await usernameField.click();
    await page.keyboard.press("Control+A");
    await page.waitForTimeout(1000);

    // Copy (Ctrl + C)
    await page.keyboard.press("Control+C");
    await page.waitForTimeout(1000);

    // Paste into Password field (Ctrl + V)
    await passwordField.click();
    await page.keyboard.press("Control+V");
    await page.waitForTimeout(3000);

    // Validate paste operation
    await expect(passwordField).toHaveValue("Vishnu");

});
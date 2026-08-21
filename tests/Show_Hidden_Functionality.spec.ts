import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.letskodeit.com/practice');
});

test("Test Hide Button", async ({ page }) => {

    await page.locator("#hide-textbox").click();

    await expect(page.locator("#displayed-text")).toBeHidden();
});

test("Test Show Button", async ({ page }) => {

     const textBox = page.locator("#displayed-text");

    await page.locator("#show-textbox").click();

    await expect(textBox).toBeVisible();

    let placeholder=await textBox.getAttribute("placeholder");

    console.log(placeholder);

    
});
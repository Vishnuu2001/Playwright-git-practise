import { test, expect } from '@playwright/test';

test("Multiple browser tabs", async ({ page, context }) => {

    await page.goto("https://www.letskodeit.com/practice");

    const openTabButton = page.locator("#opentab");

    // Wait for the new tab to open
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        openTabButton.click()
    ]);

    // Wait until the new tab is fully loaded
    await newTab.waitForLoadState();

    // Click HOME link in the new tab
    await newTab.locator("a[href='/home']").click();

    // Validate title
    await expect(newTab).toHaveTitle("Home Page");

});
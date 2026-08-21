import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.letskodeit.com/practice');
});

test('Checking Disable button', async ({ page }) => {

  const textBox = page.locator('#enabled-example-input');
  const disableButton = page.locator('#disabled-button');

  await disableButton.click();

  await expect(textBox).toBeDisabled();
});

test("Checking Enable button",{tag:['@smoke','@sanity'] },async ({ page }) => {

  const textBox = page.locator('#enabled-example-input');
  const disableButton = page.locator('#disabled-button');
  const enableButton = page.locator('#enabled-button');

  // Disable first
  await disableButton.click();
  await expect(textBox).toBeDisabled();

  // Enable again
  await enableButton.click();
  await expect(textBox).toBeEnabled();
});
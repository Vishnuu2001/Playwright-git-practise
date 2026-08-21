import { test, expect } from '@playwright/test';


test("Test checkbox",async ({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    let BMWCheckbox=page.locator("input[id='bmwcheck']")
    await BMWCheckbox.click()
    await page.waitForTimeout(4000)
    expect(BMWCheckbox).toBeChecked()

    await BMWCheckbox.click()
    await page.waitForTimeout(4000)
    expect(BMWCheckbox).not.toBeChecked()
})
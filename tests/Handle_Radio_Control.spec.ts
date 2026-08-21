import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
test("Handle Radio Control",async({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    let RadioControl=await page.locator("input[id='bmwradio']")
    await RadioControl.click()
    await expect(RadioControl).toBeChecked()

})
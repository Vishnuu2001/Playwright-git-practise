import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';

test("Upload single file",async ({page})=>{
    await page.goto("https://www.way2automation.com/way2auto_jquery/registration.php#load_box")
    let fileField=await page.locator("input[type='file']")
    await fileField.setInputFiles("C:\\Baremood\\package-lock.json") //use \\
    await page.waitForTimeout(5000)

})
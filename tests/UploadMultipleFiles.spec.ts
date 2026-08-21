import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
test("Upload mutiple files",async({page})=>{
    await page.goto("https://www.w3schools.com/jsref/tryit.asp?filename=tryjsref_fileupload_multiple")
    let IframeElement=page.frameLocator("iframe[id='iframeResult']")
    let FileElement=IframeElement.locator("input[id='myFile']")
    await FileElement.setInputFiles(["C:\\PlaywrightAutomation\\playwright-report\\index.html","C:\\PlaywrightAutomation\\package.json"]) //use \\
    await page.waitForTimeout(5000)

})
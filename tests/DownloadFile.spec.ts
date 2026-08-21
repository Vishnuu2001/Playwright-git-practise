import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';

test("Download file", async({page})=>{
    test.setTimeout(60000)
    await page.goto("https://www.selenium.dev/downloads/")
    console.log("Waiting for download event starts")
    let downloadfile=page.waitForEvent("download")
    
    console.log("Going to click on Download link")
    let Downloadlink=page.getByRole("link",{name: "4.44.0",exact:true})
    await Downloadlink.click()
    console.log("Download link clicked")
    
    let download=await downloadfile
    console.log("Download completed")
    await download.saveAs("D:\\Pranoday\\SelGrid.jar")
    console.log("Downloaded file saved")


})
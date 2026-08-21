import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
test("Handle Hyperlink control", async ({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    //let Home_Link=page.getByRole("link",{name:"HOME",exact: true})
    let Home_Link=page.getByRole("link",{name:"HOME"}).nth(0)
    await Home_Link.click()
    await expect(page).toHaveTitle("Home Page")

})
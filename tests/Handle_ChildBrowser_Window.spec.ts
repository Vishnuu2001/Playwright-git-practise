import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';

test("Handle child browser window",async({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    let OpenWindowButton=page.locator("button[id='openwindow']")
    await OpenWindowButton.click()
    //await page.waitForTimeout(5000)
    /*
        When a child browser window gets opened. 'popup'
        event gets triggered. Following statement pauses a script
        until a popup event triggers and once it is triggered
        popup window reference is returned to us which we are
        storing in a variable "PopupWindow"
    */
    let PopupWindow=await page.waitForEvent("popup")
    /*
        When we say page.locator/ page.getByRole(),
        element is search inside MAIN browser window. Now when we
        want to search for an element inside popupwindow
        we need to call these with the reference of PopupWindow
        and not page.

        Whenever we use page reference script will work on MAIN 
        browser window. Whenever we will use popup window
        reference, script will work on popup window.
    */
    let SignInLink=PopupWindow.getByRole("link",{name:"SIGN IN"})
    await SignInLink.click()
    await page.waitForTimeout(5000)
    console.log(await page.title())
    //Following statement will close popup window
    await PopupWindow.close()
    await page.waitForTimeout(5000)

})
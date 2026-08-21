import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';

test("Perform paste operation",async ({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    let UsernameField=page.getByPlaceholder("Username")
    let PasswordField=page.getByPlaceholder("Password")

    await UsernameField.fill("Vishnu")
    //Select ALL
    await page.keyboard.down("Control")
    await page.keyboard.type("a")
    await page.keyboard.up("Control")
    await page.waitForTimeout(2000)

    //Copy
    await page.keyboard.down("Control")
    await page.keyboard.type("c")
    await page.keyboard.up("Control")
    await page.waitForTimeout(2000)

    await PasswordField.click()

    //Paste
    await page.keyboard.down("Control")
    await page.keyboard.type("v")
    await page.keyboard.up("Control")
    await page.waitForTimeout(5000)


})
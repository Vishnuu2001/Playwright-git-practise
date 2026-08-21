import { test, expect } from '@playwright/test';

test("Basic Auth",async({browser})=>{
    let browsercontext=await browser.newContext(
        {
            httpCredentials:
            {
                username: "admin",
                password:"admin"
            }

    })
    let mypage=await browsercontext.newPage()
    await mypage.goto("https://the-internet.herokuapp.com/basic_auth")
    await mypage.waitForTimeout(5000)
})
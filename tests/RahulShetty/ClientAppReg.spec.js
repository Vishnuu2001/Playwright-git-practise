const {test,expect} = require('@playwright/test')

test('clientPaget test',async({page})=> {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("//a[text()='Register here']").click();

    await page.locator('#firstName').fill("Vishnu")
    await page.locator('#lastName').fill("Kannan")
    await page.locator("//select[@formcontrolname='occupation']").selectOption("Engineer")
        
    //await page.locator('#login').click();


})


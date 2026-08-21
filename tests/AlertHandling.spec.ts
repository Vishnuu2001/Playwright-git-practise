
/*
    1. API automation
    2. How to access application without performing login--DONE
    3. Custom fixtures
    
*/
import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';

test("Test alert message",async({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    let NameField=page.getByPlaceholder("Enter Your Name")
    await NameField.fill("Vishnu");
    
    //below event handling function should be written first, then only it will look for alert and handles when alert comesin

       page.on('dialog',async(alertwindow)=>{
        //Code to read alert message and close it.
        //This will read an alert message
        await page.waitForTimeout(3000);
        let Alertmessage=await alertwindow.message()
        console.log(Alertmessage)
        //This will close the popup box
        await alertwindow.accept()
    })
  
    let Alertbutton=page.locator("input[id='alertbtn']")
    await Alertbutton.click();
    await page.waitForTimeout(5000);
});
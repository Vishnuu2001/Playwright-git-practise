import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
test("Handling Select dropdown",async({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    /*
        Dropdown/single select elements are designed using:
        1. select tag
        2. option tags
        Each option we see after opening a dropdown has a corresponding
        option tag specified inside <select></select>
        Every option element has unique:
        1. Index: Every option has unique index, starting from 0
        2. Value
        3. Visible text    

        <select id="carselect" name="cars"> 
            <option value="bmw">BMW</option>  0
            <option value="benz">Benz</option> 1 
            <option value="honda">Honda</option> 2 
        </select>

        To select an option from dropdown we have following 3 ways:
        1. By Index
        2. By value
        3. By Visible text(label)
        We can use selectoption() method from playwright.
        It takes following 2 arguements:
        1. locator of select element
    */
   //1. By index
   await page.selectOption("select[id='carselect']",{index: 1});
   await page.waitForTimeout(3000)
   //2. By value
   await page.selectOption("select[id='carselect']",{value: 'honda'})
   await page.waitForTimeout(3000)
   //3. By Visible text/label
   await page.selectOption("select[id='carselect']",{label: "BMW"})
   await page.waitForTimeout(3000)
})
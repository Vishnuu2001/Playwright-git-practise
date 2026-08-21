import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
test("Handle multi select control",async ({page})=>{
    await page.goto("https://www.letskodeit.com/practice")
    /*
        Multi-select/listbox control supports single option 
        selection/multi-option selection
        These controls are also designed using <select> and <option> tags
        
        Each option we see after opening a dropdown has a corresponding
        option tag specified inside <select></select>
        Every option element has unique:
        1. Index: Every option has unique index, starting from 0
        2. Value
        3. Visible text    

        <select multiple="" size="3" id="multiple-select-example" name="multiple-select-example"> 
            <option value="apple">Apple</option> 
            <option value="orange">Orange</option> 
            <option value="peach">Peach</option> 
        </select>


        To select an option from dropdown we have following 3 ways:
        1. By Index
        2. By value
        3. By Visible text(label)
        We can use selectoption() method from playwright.
        It takes following 2 arguements:
        1. locator of select element
    */
   // To perform single option selection we have to specify single json object
    await page.selectOption("select[id='multiple-select-example']",{index: 1})
  // To perform multiple option slection we have to specify an array
  // containing json objects
    await page.selectOption("select[id='multiple-select-example']",[{index: 1},{value: "apple"},{label: "Peach"}])
    await page.waitForTimeout(8000)



})
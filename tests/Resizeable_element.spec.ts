import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';
test("Handling re-sizeable element", async ({page})=>{
    await page.goto("https://jqueryui.com/resources/demos/resizable/default.html")
    await page.waitForTimeout(5000)
    let resizable_element=page.locator("div[id='resizable']")
    
    let resizable_element_bounding_box=await resizable_element.boundingBox()
    
    let X= resizable_element_bounding_box?.x
    let Y= resizable_element_bounding_box?.y
    let WIDTH = resizable_element_bounding_box?.width
    let HEIGHT = resizable_element_bounding_box?.height

    let draggable_Point_X_CoOrdinate=(X ?? 0)+(WIDTH ?? 0)-10
    let draggable_Point_Y_CoOrdinate=(Y ?? 0)+(HEIGHT ?? 0)-10

    let New_X=900
    let New_Y=900

    await page.mouse.move(draggable_Point_X_CoOrdinate,draggable_Point_Y_CoOrdinate)
    await page.mouse.down()
    //Increasing both HEIGHT and WIDTH
    //await page.mouse.move(New_X,New_Y)
    //Increasing only WIDTH by keeping height as original
    //await page.mouse.move(New_X,(HEIGHT ?? 0))
    //Increasing only HEIGHT by keeping width as original
    await page.mouse.move((WIDTH ?? 0),New_Y)
    
    await page.mouse.up()
    await page.waitForTimeout(5000)


})
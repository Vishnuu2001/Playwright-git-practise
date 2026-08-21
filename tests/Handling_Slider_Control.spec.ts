import { test, expect } from '@playwright/test';

test("Handle Slider control",async ({page})=>{
    await page.goto("https://jqueryui.com/resources/demos/slider/default.html");
    await page.waitForTimeout(5000);
    let SliderElement=await page.locator("div[id='slider']");

    //boundingBox used to get vlue of x,y,height,width
    let sliderBoundingBox=await SliderElement.boundingBox();

    let X=sliderBoundingBox?.x
    let Y=sliderBoundingBox?.y
    let Height=sliderBoundingBox?.height
    let Width=sliderBoundingBox?.width

    //Mid of X and Y
    let Mid_X= (X ?? 0) + (Width ?? 0)/2;
    let Mid_Y=(Y ?? 0) + (Height ?? 0)/2;

    //Move
    await page.mouse.move(Mid_X,Mid_Y);
    await page.mouse.down();
    await page.mouse.move(Mid_X+300,Mid_Y);
    await page.mouse.down();

})
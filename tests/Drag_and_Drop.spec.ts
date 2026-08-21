import { test, expect } from '@playwright/test';
import { chromium, Browser, BrowserContext, Page, Locator } from 'playwright';

test("Handle drag and drop",async ({page})=>{
    await page.goto("https://jqueryui.com/resources/demos/droppable/default.html")
    await page.waitForTimeout(5000)
    /*
	We need to get mid of X element(from ehich we drag the ouse pointer) and mid of Y element(to which we drop the element)
    */
    let draggable_element= page.locator("div[id='draggable']")
    let droppable_element= page.locator("div[id='droppable']")

    //Find the MID point of draggable
    let draggable_bounding_box=await draggable_element.boundingBox();
    
    let draggable_X=draggable_bounding_box?.x // bounding box give the specifications of the element such as width,height.
    let draggable_Y= draggable_bounding_box?.y
    let draggable_WIDTH=draggable_bounding_box?.width
    let draggable_HEIGHT=draggable_bounding_box?.height
    
    let X_CoOrdinate_Draggable_MID_Point=((draggable_X ?? 0) + (draggable_WIDTH ?? 0)/2);
    let Y_CoOrdinate_Draggable_MID_Point=((draggable_Y ?? 0) + (draggable_HEIGHT ?? 0)/2);
  
  //Droppable
    let droppable_bounding_box=await droppable_element.boundingBox();
    let droppable_X=droppable_bounding_box?.x
    let droppable_Y=droppable_bounding_box?.y
    let Droppable_WIDTH=droppable_bounding_box?.width
    let droppable_HEIGHT=droppable_bounding_box?.height

    let X_CoOrdinate_Droppable_MID_Point=((droppable_X ?? 0)+(Droppable_WIDTH ?? 0)/2);
    let Y_CoOrdinate_Droppable_MID_Point=((droppable_Y ?? 0) + (droppable_HEIGHT ?? 0)/2);
  
    //Move the cursor to middle of draggable element
    await page.mouse.move(X_CoOrdinate_Draggable_MID_Point,Y_CoOrdinate_Draggable_MID_Point)
    await page.waitForTimeout(2000)
    //Down - presses and hold the mouse point
    await page.mouse.down()
    //Takes the mouse pointer to the MID of droppable element
    await page.mouse.move(X_CoOrdinate_Droppable_MID_Point,Y_CoOrdinate_Droppable_MID_Point)
    //Up - Release the mouse pointer(drop)
    await page.waitForTimeout(2000)
    await page.mouse.up()
    await page.waitForTimeout(4000)

})
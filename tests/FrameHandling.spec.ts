import {test, expect } from "@playwright/test";

test("Iframe handle", async({page}) => {
  await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_input_test")

  const iframeElement =await page.frameLocator("//iframe[@id='iframeResult']")
  let firstName = await iframeElement.locator("//input[@id='fname']").fill("Vishnu")
  let lastName= await iframeElement.locator("//input[@id='lname']").fill("Kannan")
  let submitButton=await iframeElement.locator("input[type='submit']").click();


});

const {test,expect}=require('@playwright/test');

test('login Clent App',async({page})=>{
    const ProductNAme="iphone 13 pro";
await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
await page.getByPlaceholder("email@example.com").fill("vishnukannan450@gmail.com");
await page.getByPlaceholder("enter your passsword").fill("Vishnu@123");
await page.locator('#login').click();
await page.locator('.card-body').first().waitFor();
const pageTitle=await page.locator('.card-body b').allTextContents()
console.log(pageTitle)
const Products=page.locator('.card-body')  

for(let i=0;i<Products.count;i++)
{
    if(await Products.nth(i).locator('.card-body b')===ProductNAme){

        await Products.nth(i).getByRole('button', {class:'btn w-10 rounded'}).click();
        break;
    }
}

})

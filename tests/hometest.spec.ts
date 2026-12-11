import {test,expect} from "@playwright/test";
import { homepage } from "./pages/homepage"; 

test.describe('add to cart test',()=>
{
   test.beforeEach(async({page})=>
{
    await page.goto('https://www.demoblaze.com/index.html');
})

   test.afterEach(async({page})=>
{
    await page.close();

})

  test('product added to cart',async({page})=>
{
     
})
})
import {test,expect} from "@playwright/test";

test.skip('verify that we are on the Master Locator Strategies page',async({page})=>
{
   await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app#');
   await page.waitForTimeout(1000);
   const plan1=page.getByTitle('Select Plan');
   await plan1.click();
})
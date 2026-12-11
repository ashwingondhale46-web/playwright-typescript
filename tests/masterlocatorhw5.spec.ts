import {test,expect} from "@playwright/test";

test('verify that we are on the Master Locator Strategies page',async({page})=>
{
   await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app#');
   const img1=page.getByAltText('Playwright logo');
   await expect(img1).toBeVisible();
   const img2=page.getByAltText('Ant carrying food');
   await expect(img2).toBeVisible();
   const  img3=page.getByAltText('Red apple fruit');
   await expect(img3).toBeVisible();
   const img4=page.getByAltText('Puppy on a boat');
   await expect(img4).toBeVisible();
   const img5=page.getByAltText('Test automation icon');
   await expect(img5).toBeVisible();
   const img6=page.getByAltText('Various fruits display')
   await expect(img6).toBeVisible();




})
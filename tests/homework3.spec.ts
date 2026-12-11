import {test,expect} from "@playwright/test";

test('verify that we are on playwright locators page',async({page})=>
{
   await page.goto('https://sdetqa.vercel.app/pw-locators-practice-app#');
   await page.waitForTimeout(3000);
   const labletext=page.getByText('getByLabel()');
   await expect(labletext).toBeVisible();
   const controltext=page.getByText('Locate form controls by their associated label text.');
   await expect(controltext).toBeVisible();
   const emailtext=page.getByLabel('Email Address:');
   await emailtext.fill('ashwingondhale@gamil.com');
   const passtext=page.getByLabel('Password:');
   await passtext.fill('ashuashu');
   const agetext=page.getByLabel('Your Age:');
   await agetext.fill('23');
   const shippingtext=page.getByText('shipping method');
   await expect(shippingtext).toBeVisible();
   const standardtext=page.getByLabel('Standard');
   await standardtext.click();
   const expresstext=page.getByLabel('Express');
   await expresstext.click();
})
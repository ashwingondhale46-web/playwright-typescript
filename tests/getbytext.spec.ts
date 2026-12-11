import {test,expect} from "@playwright/test";

test("verify we are on the playwright locators page.",async({page})=>
{
  await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
  const locatorpw = page.getByText("Locate elements by their text content.");
  await expect(locatorpw).toBeVisible();
  await page.waitForTimeout(5000);
  const importanttext= page.getByText("This paragraph contains some important text that you might want to locate");
  await expect(importanttext).toBeVisible();
  const colourtext=page.getByText("Another paragraph with colored text for demonstration.");
  await expect(colourtext).toBeVisible();
  const pwheading=page.getByRole('heading',{name:'playwright locators'});
  await expect(pwheading).toBeVisible();
  const headaction= page.getByRole('button',{name:'primary action'});
  await expect(headaction).toBeVisible();
 const productlink = page.getByRole('link', { name: /products/i }).first();
 await expect(productlink).toBeVisible();
 const divbutton= page.getByRole('button',{name:"Div with button role"});
 await expect(divbutton).toBeVisible();
 const submitbutton= page.getByText('submit form');
 await expect(submitbutton).toBeVisible();
})

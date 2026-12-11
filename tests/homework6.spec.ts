import {test,expect}from '@playwright/test'

test('verift that we are on the playwright locators page',async({page})=>
{
   await page.goto('https://sdetqa.vercel.app/pw-locators-practice-app#');
   await page.waitForTimeout(5000);
   const getbytestidtext=page.getByText('getByTestId()');
   await expect(getbytestidtext).toBeVisible();
   const datatext=page.getByText("Locate elements by their data-testid attribute (or other configured attribute).");
   await expect(datatext).toContainText('data-testid');
   const username=page.getByText('John Doe');
   await expect(username).toBeVisible();
   const testid=page.getByTestId('profile-email');
   await expect(testid).toContainText('john.doe');
   const editbutton=page.getByRole('button',({name:'Edit Profile'}));
   await expect(editbutton).toBeVisible();
   const producttext=page.getByText('Product A');
   await expect(producttext).toBeVisible();
   const productvalue=page.getByText('$19.99');
   await expect(producttext).toBeVisible();
   const productB=page.getByText('Product B');
   await expect(productB).toBeVisible();
   const productBvalue=page.getByText('$29.99');
   await expect(productBvalue).toBeVisible();
   const productC=page.getByText('Product C');
   await expect(productC).toBeVisible();
   const productCvalue=page.getByText('Product C');
   await expect(productCvalue).toBeVisible();



})
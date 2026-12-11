import {test,expect} from "@playwright/test";

test('verify that we are on plawright locators page',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/pw-locators-practice-app#');
    await page.waitForTimeout(3000);
    const placeholdertext=page.getByText('getByPlaceholder()')
    await expect(placeholdertext).toBeVisible();
    const inputtext=page.getByText('Locate input elements by their placeholder text.');
    await expect(inputtext).toContainText('by their placeholder text.');
    const placeholdername=page.getByPlaceholder('Enter your full name');
    await placeholdername.fill('ashwin gondhale');
    const placeholdernumber=page.getByPlaceholder('placeholder="Phone number (xxx-xxx-xxxx)');
    await placeholdernumber.fill('9998888222');
    const placeholdermsg=page.getByPlaceholder('Type your message here...');
    await placeholdermsg.fill('good morning testers');
    const placeholderproduct=page.getByPlaceholder('Search products...');
    await placeholdermsg.fill('any products');
    const placeholderbutton=page.getByPlaceholder('search');
    await expect(placeholderbutton).toBeVisible();
})
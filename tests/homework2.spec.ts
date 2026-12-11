import {test,expect} from "@playwright/test";

test('verify that we are on the locators page.',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/pw-locators-practice-app#');
    const gettext=page.getByText('getByText');
    await expect(gettext).toBeVisible();
    const contenttext=page.getByText('Locate elements by their text content.');
    await expect(contenttext).toBeVisible();
    const importanttext=page.getByText('This paragraph contains some important text that you might want to locate.');
    await expect(importanttext).toBeVisible();
    const colourtext=page.getByText('Another paragraph with colored text for demonstration.');
    await expect(colourtext).toBeVisible();
    const listitemtext=page.getByText('List item 1');
    await expect(listitemtext).toBeVisible();
    const listitem2=page.getByText('List item 2 with link');
    await expect(listitem2).toBeVisible();
    const specialtext=page.getByText('Special: Unique text identifier');
    await expect(specialtext).toContainText('text identifier');
    const submittext=page.getByText('Submit Form');
    await expect(submittext).toBeVisible();
    const clicktext=page.getByText('Click the button above to submit your information.');
    await expect(clicktext).toBeVisible();
    

})
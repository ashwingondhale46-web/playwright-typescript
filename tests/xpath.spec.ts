import {test,expect}from '@playwright/test'

test('xpath Axes',async({page})=>
{
    await page.goto('https://demowebshop.tricentis.com/');
    await page.waitForTimeout(3000);
    const searchbox=page.locator("//input[@value='Search store']")
    await expect(searchbox).toBeVisible();
    const loginbutton=page.getByRole('link',({name:'Log in'}));
    await expect(loginbutton).toBeVisible();
    await expect(loginbutton).toBeEnabled();
    await loginbutton.click();
    const register=page.getByRole('link',({name:'Register'}));
    await expect(register).toBeVisible();
    await expect(register).toBeEnabled();
    await register.click();

})
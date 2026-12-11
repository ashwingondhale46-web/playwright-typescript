import {test,expect}from '@playwright/test'
    test('vaidate the title',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay');
    await page.waitForTimeout(3000);

    const simple = page.getByRole('button',({name:'Simple'}));
    await expect(simple).toBeVisible();
    await simple.click();
})
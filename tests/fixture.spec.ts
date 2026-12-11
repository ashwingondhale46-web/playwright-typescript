import {test,expect}from '@playwright/test'
    test('vaidate the shadowdom',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay');
    const pagelogo = page.locator("//span[@class='logo']").filter({hasText:'AutoPlay'});
    await expect(pagelogo).toBeVisible();
    await page.waitForTimeout(3000);
})
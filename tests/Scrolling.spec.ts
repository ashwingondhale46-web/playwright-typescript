import {test,expect}from '@playwright/test'
    test('vaidate the autoscroll',async({page})=>
{
    await page.goto('https://www.worldometers.info/geography/flags-of-the-world/');
    await page.waitForTimeout(3000);
    const india = page.getByAltText('Flag of India');
    await india.scrollIntoViewIfNeeded();
    await expect(india).toBeVisible();
    await page.waitForTimeout(2000);

})
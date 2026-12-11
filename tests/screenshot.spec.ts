import {test,expect}from '@playwright/test'
    test('vaidate the autoscroll',async({page})=>
{
    await page.goto('https://www.google.com/?zx=1793787634912');
    const logo = page.locator('.ESTs9d').nth(0);
    await page.screenshot({path:'D:\\PLAYWRIGHT\\excel workbooks\\screenshots\\logo.png'})
})
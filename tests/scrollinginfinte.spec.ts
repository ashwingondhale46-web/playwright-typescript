import {test,expect}from '@playwright/test'
    test('vaidate the autoscroll',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay');
    await page.waitForTimeout(3000);
})
import {test,expect}from '@playwright/test'
    test('slider ',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await page.waitForTimeout(3000);
    const slider = page.locator('.ui-slider-handle');
    const slider1 = slider.nth(0);
    const slider2 = slider.nth(1);
    await slider1.focus()
    await page.keyboard.press('Home');
    await page.waitForTimeout(3000);
    await slider2.focus();
    await page.keyboard.press('End');

})
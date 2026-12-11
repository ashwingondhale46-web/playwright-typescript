import {test,expect}from '@playwright/test'
    test('vaidate the title',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await page.waitForTimeout(3000);
    await page.locator('#PopUp').click();
    await page.waitForTimeout(3000);
    const popupBox = page.locator('#inlinePopup');
    await expect(popupBox).toBeVisible();
    await expect(popupBox.getByRole('heading',{name:'Be always in touch'})).toBeVisible();
    expect(popupBox.getByRole('button',{name:'Yes'}).click());
    await expect(popupBox).toBeHidden();
    await expect(page.getByRole('heading',{name:' PopUp'})).toBeVisible();
    await page.waitForTimeout(5000);

})
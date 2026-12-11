import {test,expect}from '@playwright/test'
    test('vaidate the shadowdom',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay')
    const heading = page.locator("h3",{hasText:' SVG Elements'});
    await expect(heading).toBeVisible();
    const shape1 = page.locator('circle.shape');
    await expect(shape1).toBeVisible();
    const fill1 = await shape1.getAttribute("fill");
    await expect(fill1).toBe('DeepSkyBlue');
    await page.waitForTimeout(3000);
    

})
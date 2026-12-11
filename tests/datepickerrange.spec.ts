import {test,expect, Page}from '@playwright/test'

test("verify that date range is validate",async({page})=>{

    await page.goto('https://sdetqa.vercel.app/autoplay.html')
    const startdate = page.locator("#start-date");
    await expect(startdate).toBeVisible();
    await expect(startdate).toBeEnabled();
    await startdate.fill('2005-11-14');
    await page.waitForTimeout(3000);

    const enddate = page.locator("#end-date");
    await expect(enddate).toBeVisible();
    await expect(enddate).toBeEnabled();
    await enddate.fill('2026-10-14');
})
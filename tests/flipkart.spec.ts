import {test,expect} from "@playwright/test";

test('1. flipkart website',async({page})=>{
    await page.goto('https://www.flipkart.com/');
    await page.waitForTimeout(3000);
    const close=page.getByText('✕');
    await expect(close).toBeVisible();
    await close.click();
    const searchbox=page.locator("(//input[@class='nw1UBF v1zwn26'])[1]");
    await expect(searchbox).toBeVisible();
    await searchbox.fill('smart');
    
})
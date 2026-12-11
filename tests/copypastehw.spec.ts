import {test,expect,Locator,Page} from "@playwright/test";

test("copy paste hw ",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const field1 = page.locator('#field1');
    await field1.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.waitForTimeout(2000);
    await page.keyboard.type('ashwin');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(3000);

})
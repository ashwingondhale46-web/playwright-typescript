import {test,expect,Page,Locator} from "@playwright/test";

test("keyboard events",async({page})=>
{
    await page.goto("https://gotranscript.com/text-compare");
    const text1 = page.locator("textarea[name='text1']");
    await text1.focus();
    await page.keyboard.insertText('hello brother');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(3000);


})
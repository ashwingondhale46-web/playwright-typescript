import {test,expect,Page,Locator} from "@playwright/test";

test("keyboard events",async({page})=>
{
    await page.goto("https://sdetqa.vercel.app/autoplay");
    const nametext = page.locator("#name");
    await nametext.focus();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.keyboard.type("ashwingondhale");
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Control+C');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(3000);


})
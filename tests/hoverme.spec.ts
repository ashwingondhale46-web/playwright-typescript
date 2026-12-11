import {test,expect,Locator,Page} from "@playwright/test";

test("hover events ",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const hoverme = page.locator("//*[text()='Hover me']");
    await expect(hoverme).toBeVisible();
    await hoverme.hover();
    const title = await hoverme.getAttribute('title');
    expect(title).toBe('This is a tooltip');
    await page.waitForTimeout(2000);
})
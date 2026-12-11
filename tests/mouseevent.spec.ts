import {test,expect,Locator,Page} from "@playwright/test";

test("tootle button  events ",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const togglebutton = page.locator('#toggleBtn');
    const originaltogglebuttontext = await togglebutton.innerText();
    await togglebutton.click();
    await page.waitForTimeout(1000);
    await togglebutton.click();
    await page.waitForTimeout(3000);
    const togglebuttontext = await togglebutton.innerText();
    expect(togglebuttontext).not.toBe(originaltogglebuttontext);
    await page.waitForTimeout(3000);
     
    const rightclick = page.locator("#rightClickBtn");
    await rightclick.click({button:'right'});
    const quitbutton = page.getByRole('button',({name:'Quit'}));
    await expect(quitbutton).toBeVisible();
    await quitbutton.click();
    await page.waitForTimeout(2000);
    page.on('dialog',(dialog)=>
    {
        expect (dialog.message()).toContain('Quit');
        dialog.accept();
    })
    await page.waitForTimeout(2000);

})

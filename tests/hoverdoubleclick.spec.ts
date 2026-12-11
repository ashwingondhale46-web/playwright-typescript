import {test,expect,Locator,Page} from "@playwright/test";

test("hover events ",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const doubleclick = page.getByRole('button',({name:'Double click'}));
    await doubleclick.dblclick();
    page.on('dialog',(dialog)=>
    {
      expect (dialog.message()).toBe('Double clicked!');
      dialog.accept();
      page.waitForTimeout(2000);
    })
    
})
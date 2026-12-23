import {test,expect,Locator,Page} from "@playwright/test";

test.skip("tootle button  events ",async({page})=>{
    await page.goto("https://sdetqa.vercel.app/autoplay.html");
    const source = page.getByText('Drag me',{exact:true});
    const destination = page.getByText('Drop zone',{exact:true});
    page.on('dialog',(dialog)=>
    {
      expect (dialog.message()).toContain('Dropped!');
      page.waitForTimeout(2000);
      dialog.accept();

    })
    await source.dragTo(destination);
    await page.waitForTimeout(2000);
})
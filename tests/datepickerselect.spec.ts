import {test,expect, Page}from '@playwright/test'
// function 

    async function selectDate(page:Page,targetyear:string ,targetmonth:string , targetdate:string)
    {
     
      while(true)
      {
         const currentMonth = await page.locator("select.ui-datepicker-month")
         
         const currentyear = await page.locator(".ui-datepicker-year").innerText();
      if(currentMonth === targetmonth && currentyear == targetyear)
      {
         break;
      }
    
      if(isFuture)
      {
        await page.locator(".ui-datepicker-next").click()
      }
      else
      {
        await page.locator(".ui-datepicker-prev").click()
      }
    }
      
      await page.locator(".ui-datepicker-calendar td ").getByText(targetdate, {exact:true}).click()   
    }

    test('Verify the datepicker',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await page.waitForTimeout(3000);

    const Datepicker = page.locator("#datepicker1")
    await expect(Datepicker).toBeVisible();
    await expect(Datepicker).toBeEnabled();
    await Datepicker.click();
    await page.waitForTimeout(2000);

    await Datepicker.click();
    const targetyear = "2026";
    const targetmonth = "July";
    const targetdate = "14";
    await selectDate(page,targetyear,targetmonth,targetdate);
    await page.waitForTimeout(5000); 

})

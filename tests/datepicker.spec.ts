import {test,expect, Page}from '@playwright/test'


    async function selectDate(page:Page,targetyear:string ,targetmonth:string , targetdate:string, isFuture?:boolean)
    {
     
      while(true)
      {
         const currentMonth = await page.locator(".ui-datepicker-month").innerText();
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

   test('Verify the datepicker', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Flaky datepicker animation in WebKit');

      

  test.setTimeout(60000);
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    

    const Datepicker = page.locator("#datepicker1")
    await expect(Datepicker).toBeVisible();
    await expect(Datepicker).toBeEnabled();
    await Datepicker.click();
    

    await Datepicker.click();
    const targetyear = "2003";
    const targetmonth = "November";
    const targetdate = "14";
    await selectDate(page,targetyear,targetmonth,targetdate);
    await page.waitForTimeout(1000); 

})


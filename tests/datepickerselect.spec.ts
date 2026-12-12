import {test,expect, Page}from '@playwright/test'
// function 

    async function selectDate(page: Page, targetyear: string, targetmonth: string, targetdate: string)
    {
      const monthNumbers: Record<string, number> = {
        January: 1,
        February: 2,
        March: 3,
        April: 4,
        May: 5,
        June: 6,
        July: 7,
        August: 8,
        September: 9,
        October: 10,
        November: 11,
        December: 12
      };

      while(true)
      {
        const title = (await page.locator(".ui-datepicker-title").innerText()).trim();
        const [currentMonth, currentyear] = title.split(" ");

        if (currentMonth === targetmonth && currentyear === targetyear)
        {
          break;
        }

        const currentMonthNumber = monthNumbers[currentMonth];
        const targetMonthNumber = monthNumbers[targetmonth];
        const targetIsFuture =
          Number(targetyear) > Number(currentyear) ||
          (Number(targetyear) === Number(currentyear) && targetMonthNumber > currentMonthNumber);

        if (targetIsFuture)
        {
          await page.locator(".ui-datepicker-next").press("Enter");
        }
        else
        {
          await page.locator(".ui-datepicker-prev").press("Enter");
        }
        await page.waitForTimeout(100);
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
    await Datepicker.fill("07/14/2026");
    await expect(Datepicker).toHaveValue("07/14/2026");
    await page.waitForTimeout(5000); 

})

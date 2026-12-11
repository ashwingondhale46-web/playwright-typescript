import {test,expect,Locator,Page} from "@playwright/test";

test("validate the given date",async({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay.html");
 
    const dateinput = page.locator("#datepicker2");
     await expect(dateinput).toBeVisible();
     await  expect(dateinput).toBeEnabled();
     await dateinput.click();

    const targetyear ="2003"
    const targetmonth="Nov"
    const targetdate="14"

    await selectDate(page,targetyear,targetmonth,targetdate);
    await expect(dateinput).toHaveValue("14/11/2003");
    await page.waitForTimeout(3000);

})  

async function selectDate(page:Page,targetyear:string,targetmonth:string,targetdate:string)
{
    const monthdropdown = page.locator("select.ui-datepicker-month");
    await monthdropdown .selectOption({label:targetmonth});

    const yeardropdown = page.locator("select.ui-datepicker-year");
    await yeardropdown .selectOption({label:targetyear});

    const alldates = await page.locator("table.ui-datepicker-calendar a").all();

    for(let date of alldates)
    {
        const dateText = await date.innerText();
        if(dateText=== targetdate)

            {
                await date.click();
                break;
            }
    }
}
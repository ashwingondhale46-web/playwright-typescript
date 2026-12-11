import {test,expect}from '@playwright/test'
    test('vaidate the title',async({page})=>
{
    await page.goto('https://datatables.net/examples/core/basic_init/zero_configuration.html');
    await page.waitForTimeout(5000);
    const title=page.getByRole('link',({name:'DataTables logo'}));
    await expect(title).toBeVisible();
    const tablerow= page.locator('#example tbody tr');
    const nextbutton=page.getByRole('link',({name:'Next'}));
    while(true)
    {
        await tablerow.first().waitFor({state:'visible'});
        const rowsP = await tablerow.all();
        for(const r of rowsP)
        {
            const cells=await r.locator('td').allTextContents();
            console.log(cells);
        }
        if(await nextbutton.isVisible() && await nextbutton.isEnabled())
        {
              await nextbutton.click();
              await page.waitForTimeout(3000);
        }
        else
        {
            break;
        }
    }

})
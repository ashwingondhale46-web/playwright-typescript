import {test,expect}from '@playwright/test'
    test('vaidate the title',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/autoplay.html');
    await page.waitForTimeout(3000);
    const title=page.locator('h3',{hasText:' Dynamic System Processes Table'});
    await expect(title).toBeVisible();
    const rows=await page.locator(' #taskTable tbody tr').all();
    console.log(( rows).length);
    expect(( rows).length).toBeGreaterThan(0);
    const header = await page.locator('#taskTable tbody tr').allInnerTexts();
    console.log(header);
    const diskIndex = header.findIndex(h => h.trim()==='Disk (MB/s)');
    const memoryindex = header.findIndex(h =>h.trim()==='Memory (MB)');
    console.log(diskIndex);
    console.log(memoryindex);
    await page.waitForTimeout(5000)

    for(let r of rows)
    {
       
        const processName = await r.locator('td').nth(0).innerText();
        if(processName==='Firefox')
        {
           const disk = await r.locator('td').nth(diskIndex).innerText();
           const Memory = await r.locator('td').nth(memoryindex).innerText();
            console.log("Table Disk",disk);
            console.log("Table Memory",Memory);
            const exdisk= await page.locator('strong.firefox-disk').innerText();
            const exmemory= await page.locator('strong.firefox-memory').innerText();
           await expect(page.locator('strong.firefox-disk')).toBeVisible();
           await expect(page.locator('strong.firefox-memory')).toBeVisible();
            break;

    }
}

})
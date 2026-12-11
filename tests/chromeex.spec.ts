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
    for(let r of rows)
    {
       
        const processName = await r.locator('td').nth(0).innerText();
        if(processName==='chrome')
        {
            const cpuload= await r.locator('td',{hasText:'%'}).innerText();
            const  network= await r.locator('td',{hasText:'Mbps'}).innerText();
            console.log("Table CPU",cpuload);
            console.log("Table NETWORK",network);
            const expcpu= await page.locator('strong.chrome-cpu').innerText();
            const expnet= await page.locator('strong.chrome-network').innerText();
            expect(expcpu).toEqual(cpuload);
            expect(expnet).toEqual(network);
            break;

    }
}

})
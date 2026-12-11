import {test,expect}from '@playwright/test'
    test('vaidate the autoscroll',async({page})=>
{
    await page.goto('https://www.booksbykilo.in/new-books?pricerange=201to500');
    await page.evaluate(()=>window.scrollTo(0,-document.body.scrollHeight));
    await page.waitForTimeout(4000);

})
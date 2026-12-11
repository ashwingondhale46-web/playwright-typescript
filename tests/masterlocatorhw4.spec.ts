import {test,expect} from "@playwright/test";

test('verify that we are on the Master Locator Strategies page',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app#');
    await page.waitForTimeout(1000);
    const search=page.getByPlaceholder('Search tests...')
    await search.fill('Automation testing');
    const surname=page.getByPlaceholder('Enter your username');
    await surname.fill('gondhale');
    const company=page.getByPlaceholder('name@company.com')
    await company.fill('The great company');
    const api=page.getByPlaceholder('API key (e.g. sk-...)');
    await api.fill('abcdefghi');
    const website=page.getByPlaceholder('https://your-site.com')
    await website.fill('www.google.com');
    const description=page.getByPlaceholder('Paste your test script here...');
    await description.fill('test should be performed correctly');
    const city=page.getByPlaceholder('City');
    await city.fill('Mumbai');
    const pincode=page.getByPlaceholder('ZIP / Postal code');
    await pincode.fill('100010');
    const countrycode=page.getByPlaceholder('Country code (e.g. IN)');
    await countrycode.fill('IN');


})
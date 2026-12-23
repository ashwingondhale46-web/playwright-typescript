import {test,expect}from '@playwright/test'

test.skip('verify that we are on the plawright locatord page',async({page})=>
{
    await page.goto('https://sdetqa.vercel.app/pw-locators-practice-app#');
    const titletext=page.getByText('getByTitle()');
    await expect(titletext).toBeVisible();
    const locatetext=page.getByText('Locate elements by their title attribute.');
    await expect(locatetext).toBeVisible();
    const overtext=page.getByText('Hover over these elements to see their titles:');
    await expect(overtext).toBeVisible();
    const homelink=page.getByTitle('Home page link');
    await expect(homelink).toBeVisible();
    const htmllink=page.getByTitle('HyperText Markup Language');
    await expect(htmllink).toBeVisible();
    const tooltip=page.getByText('This text has a tooltip');
    await expect(tooltip).toBeVisible();
    const clickbutton=page.getByTitle('save');
    await expect(clickbutton).toBeVisible();
    const proplan=page.getByRole('checkbox',({name:'Pro Plan'}))        
    await proplan.click();
    const name=page.getByRole('table',({name:'Name'}));
    await expect(name).toBeVisible();
    const status=page.getByRole('table',({name:'Status'}));
    await expect(status).toBeVisible();
    const  score=page.getByRole('table',({name:'Score'}));
    await expect(score).toBeVisible();
    
;})
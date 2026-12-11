import {test,expect } from "@playwright/test";

test("verify that we are on the plawright locators page.",async({page})=>
{
await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app#");
const pwlocator= page.getByRole('heading',({name:'playwright locators'}));
await expect(pwlocator).toBeVisible();
await page.waitForTimeout(5000);
const practicepw=page.getByText('You can practice using various Playwright locators on this page.');
await expect(practicepw).toBeVisible();
const highlightedtext=page.getByText("getByRole()");
await expect(highlightedtext).toBeVisible();
const ariaroles=page.getByText('Locate elements by their explicit or implicit ARIA roles.');
await expect(ariaroles).toBeVisible();
const highbutton=page.getByRole('heading',({name:'button'}));
await expect(highbutton).toBeVisible();
const primarybutton= page.getByRole('button',{name:'primary action'});
await expect(primarybutton).toBeVisible();
const togglebutton=page.getByRole('button',{name:'toggle button'});
await expect(togglebutton).toBeVisible();
const buttonrole=page.getByRole('button',{name:'Div with button role'});
await expect(buttonrole).toBeVisible();
const elementbutton=page.getByRole('heading',{name:'form elements'});
await expect(elementbutton).toBeVisible();
const userbutton=page.getByText('Username:');
await expect(userbutton).toBeVisible();
const textbox=page.getByRole('textbox',{name:'username:'});
await textbox.fill('ashwin');
await expect(textbox).toHaveValue('ashwin');
const accepttext=page.getByRole('checkbox',{name:"accept terms"});
await expect(accepttext).toBeVisible();
const navtext=page.getByRole('heading',{name:'navigation'});
await expect(navtext).toBeVisible();
const homebutton=page.getByRole('menuitem',{name:'home'}).getByRole('link')
await expect(homebutton).toBeVisible();
const productbutton=page.getByRole('menuitem',{name:'products'}).getByRole('link');
await expect(productbutton).toBeVisible();
const contactbutton=page.getByRole('menuitem',{name:'contact'}).getByRole('link');
await expect(contactbutton).toBeVisible();
const importanttext=page.getByText('This is an important alert message!');
await expect(importanttext).toBeVisible();

})
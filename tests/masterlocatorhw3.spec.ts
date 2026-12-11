import {test,expect}from '@playwright/test'

test('verify that we are on the Master Locator Strategies',async({page})=>
{
   await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app#');
   await page.waitForTimeout(1000);
   const Fname=page.getByLabel('First Name');
   await Fname.fill('Ashwin');
   const Lname=page.getByLabel('Last Name');
   await Lname.fill('Gondhale');
   const email=page.getByLabel('Email Address');
   await email.fill('ashwingondhale@gmailcom');
   const phone=page.getByLabel('Phone Number');
   await phone.fill('124567890');
   const password=page.getByRole('textbox',({name:'Password',exact:true}));
   await password.fill('ashu1234');
   const confirmpassword=page.getByRole('textbox',({name:'Confirm Password',exact:true}));
   await confirmpassword.fill('ashu1234');
   const country=page.getByLabel('Country');
   await country.selectOption('India')
   await expect(country).toBeVisible();
   const role=page.getByLabel('Role')
   await role.selectOption('QA Engineer');
   await expect(role).toBeVisible();
   const bio=page.getByLabel('Bio');
   await bio.fill('Im the devil of my word');
   const submit=page.getByRole('button',({name:'Submit Registration'}));
   await submit.click();
   const clear=page.getByRole('button',({name:'Clear Form'}));
   await clear.click();


})
import {test,expect} from "@playwright/test";

test('verify that we are on Master Locator Strategies page',async({page})=>
{
  await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app#');
  await page.waitForTimeout(1000);
  const welcometext=page.getByText('Welcome, John! 👋')
  await expect(welcometext).toBeVisible();
  const tasktext=page.getByText('You have 3 pending tasks and 12 passing tests today.');
  await expect(tasktext).toBeVisible();
  const buildext=page.getByText('Build #4821 Passed');
  await expect(buildext).toBeVisible(); 
  const enevironmenttext=page.getByText('Production Ready');
  await expect(enevironmenttext).toBeVisible();
  const bananatext=page.getByText('Banana');
  await expect(bananatext).toBeVisible();
  const orangetext=page.getByText('Orange');
  await expect(orangetext).toBeVisible();
  const mangotext=page.getByText('Mango');
  await expect(mangotext).toBeVisible();
  const trailtext=page.getByText('Your free trial expires in 7 days. Upgrade to Pro to keep all features.');
  await expect(trailtext).toBeVisible();



})
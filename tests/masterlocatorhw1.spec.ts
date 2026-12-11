import{test,expect}from '@playwright/test'

test('verify that we are on the Master Locators Strategies',async({page})=>
{
   await page.goto('https://sdetqa.vercel.app/pw-locators-demo-app');
   await page.waitForTimeout(3000);
   const locatortitle=page.getByText('Master Locator Strategies');
   await expect(locatortitle).toBeVisible();
   const titletext=page.getByText('A hands-on reference page with real elements for every Playwright locator method. Build your tests against elements that actually exist.')
   await expect(titletext).toContainText('Build your tests against');
   const dashboardlink=page.getByRole('link',({name:'Dashboard'}));
   await expect(dashboardlink).toBeVisible();
   const projectlink=page.getByRole('link',({name:'Projects'}));
   await expect(projectlink).toBeVisible();
   const reportslink=page.getByRole('link',({name:'Reports'}));
   await expect(reportslink).toBeVisible();
   const Settingslink=page.getByRole('link',({name:'Settings'}));
   await expect(Settingslink).toBeVisible();
   const heading=page.getByRole('heading',({name:'Welcome to the Dashboard'}));
   await expect(heading).toContainText('Welcome');
   const projectheading=page.getByRole('heading',({name:'Your projects at a glance'}));
   await expect(projectheading).toContainText('glance');
   const signinbutton=page.getByRole('button',({name:'Sign In'}));
   await signinbutton.click({force: true});
   const createbutton=page.getByRole('button',({name:'Create Account'}));
   await createbutton.click();
   const deletebutton=page.getByRole('button',({name:'Delete'}));
   await deletebutton.click();
   const savebutton=page.getByRole('button',({name:'Save Changes'}));
   await savebutton.click();
   const subscribe=page.getByRole('checkbox',({name:' Subscribe to newsletter'}));
   await subscribe.click();
   const enable=page.getByRole('checkbox',({name:'Enable notifications'}));
   await enable.click();
   const freeplan=page.getByRole('radio',({name:'Free Plan'}));
   await freeplan.click();
   const proplan=page.getByRole('radio',({name:'Pro Plan'}))
   await proplan.click();
   const name=page.getByRole('columnheader',({name:'Name'}));
   await expect(name).toBeVisible();
   const status=page.getByRole('columnheader',({name:'Status'}));
   await expect(status).toBeVisible(); 
   const  score=page.getByRole('columnheader',({name:'Score'}));
   await expect(score).toBeVisible();
   const action=page.getByRole('columnheader',({name:'Action'}));
   await expect(action).toBeVisible();
   const alpha=page.getByText('Alpha Test Suite');
   await expect(alpha).toBeVisible();
   const beta=page.getByText('Beta Integration');
   await expect(beta).toBeVisible();
   const gamma=page.getByText('Gamma E2E Flow')
   await expect(gamma).toBeVisible();
   const active=page.getByText('● Active');
   await expect(active).toBeVisible();
   const Pending=page.getByText('● Pending');
   await expect(Pending).toBeVisible();
   const error=page.getByText('● Error');
   await expect(error).toBeVisible();
   const alphascore=page.getByText('98%');
   await expect(alphascore).toBeVisible();
   const betascore=page.getByText('72%');
   await expect(betascore).toBeVisible();
   const gammascore=page.getByText('41%');
   await expect(gammascore).toBeVisible();
   const aplharun=page.getByRole('row',({name:'Alpha Test Suite'})).getByRole('button',({name:'Run'}));
   await aplharun.click();
   const betarun=page.getByRole('row',({name:'Beta Integration'})).getByRole('button',({name:'Run'}));
   await aplharun.click();
   const gammarun=page.getByRole('row',({name:'Gamma E2E Flow'})).getByRole('button',({name:'Run'}));
   await gammarun.click();



})
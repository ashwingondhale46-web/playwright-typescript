import {test,expect} from "@playwright/test";

const pageurl= 'https://sdetqa.vercel.app/autoplay';
test.describe('Data Entry Form',()=>{
    test.beforeEach(async({page})=>{
        await page.goto(pageurl);
        await expect(page.getByText('AutoPlay')).toBeVisible();
    });
    test.afterEach(async({page})=>{
        await page.close();

    })
//     test('2.Locate Full name field',async({page})=>
// {
//    const fullname=page.getByLabel('Full name')
//    await expect(fullname).toBeVisible();
//    await expect(fullname).toBeEnabled();
//    await expect(fullname).toHaveAttribute('maxlength','15');
//    await fullname.fill('JohnCanedy');
//    await expect(fullname).toHaveValue('JohnCanedy');
//    const emailid=page.getByLabel('Email');
//    await expect(emailid).toBeVisible();
//    await emailid.fill('tester@example.com');
//    await expect(emailid).toHaveValue('tester@example.com');
//    const phone=page.getByLabel('Phone');
//    await expect(phone).toBeVisible();
//    await phone.fill('+91 1234567898');
//    await expect(phone).toHaveValue('+91 1234567898');
//    const address=page.getByLabel('Address');
//    await address.fill('2001/a wing \n hanuman apartment');
//    await expect(address).toHaveValue('2001/a wing \n hanuman apartment');
// })
// test('3. Radio Button (Gender) Validation',async({page})=>
// {
//    const male=page.getByLabel('Male',{exact:true});
//    const female=page.getByLabel('Female',{exact:true});
//    await expect(male).toBeVisible();
//    await expect(male).toBeEnabled();
//    await expect(female).toBeEnabled();
//    await female.check();
//    await expect(female).toBeChecked();
//    await expect(male).not.toBeUndefined();
// })

//  test('4.Checkbox (Days) Validation',async({page})=>{
//   const suncheck=page.getByRole('checkbox',{name:'Sun'});
//   await suncheck.check();
//   await page.waitForTimeout(3000);
//  })

//  test('5.Checkbox (Days) Validation',async({page})=>{
//    const allday= ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
//    for(const day of allday)
//    {
//      const checkbox=page.getByLabel(day);
//      await checkbox.check();
//      await page.waitForTimeout(3000);
//  }
//  })

// test('6.Checkbox (Days) Validation',async({page})=>{
//    const allday= ['Mon','Tue','Wed','Thu'];
//    for(const day of allday)
//    {
//      const checkbox=page.getByLabel(day);
//      await checkbox.check();
//      await page.waitForTimeout(3000);
//    }
// })
// test('7.Checkbox (Days) Validation by index',async({page})=>{
//   const allday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const index = [1, 3, 6];

// for (const i of index) {
//   await page.getByLabel(allday[i]).check();
//   await page.waitForTimeout(3000);
// }
// })
// test('8.Checkbox (Days) Validation only friday',async({page})=>{
//    const friday=page.getByLabel('Fri');
//    await friday.check();
//    await page.waitForTimeout(3000);
// })
//  test('9. Locate Submit button.',async({page})=>{
//     const submitbutton = page.locator('form').getByRole('button', { name: /submit/i });
//     await expect(submitbutton).toBeVisible();
//    await expect(submitbutton).toBeEnabled();
//    await submitbutton.click();
//    await page.waitForTimeout(3000);
// })
 test('10. Leave all fields empty and click Submit.',async({page})=>{  
   const submitbutton = page.getByRole('button', { name: 'Submit' });
     await expect(submitbutton).toBeVisible();
     await expect(submitbutton).toBeEnabled();
     await submitbutton.click();
 })
})

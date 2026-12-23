# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dataentryhw1.spec.ts >> Data Entry Form >> 10. Leave all fields empty and click Submit.
- Location: tests\dataentryhw1.spec.ts:91:6

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Submit' })
Expected: visible
Error: strict mode violation: getByRole('button', { name: 'Submit' }) resolved to 2 elements:
    1) <button type="submit" class="btn btn-primary">…</button> aka getByRole('button', { name: ' Submit' })
    2) <button class="btn btn-primary" onclick="calculateRange()">…</button> aka getByRole('button', { name: ' Submit' })

Call log:
  - Expect "toBeVisible" getByRole('button', { name: 'Submit' }) with timeout 5000ms
  - waiting for getByRole('button', { name: 'Submit' })

```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | 
  3  | const pageurl= 'https://sdetqa.vercel.app/autoplay';
  4  | test.describe('Data Entry Form',()=>{
  5  |     test.beforeEach(async({page})=>{
  6  |         await page.goto(pageurl);
  7  |         await expect(page.getByText('AutoPlay')).toBeVisible();
  8  |     });
  9  |     test.afterEach(async({page})=>{
  10 |         await page.close();
  11 | 
  12 |     })
  13 | //     test('2.Locate Full name field',async({page})=>
  14 | // {
  15 | //    const fullname=page.getByLabel('Full name')
  16 | //    await expect(fullname).toBeVisible();
  17 | //    await expect(fullname).toBeEnabled();
  18 | //    await expect(fullname).toHaveAttribute('maxlength','15');
  19 | //    await fullname.fill('JohnCanedy');
  20 | //    await expect(fullname).toHaveValue('JohnCanedy');
  21 | //    const emailid=page.getByLabel('Email');
  22 | //    await expect(emailid).toBeVisible();
  23 | //    await emailid.fill('tester@example.com');
  24 | //    await expect(emailid).toHaveValue('tester@example.com');
  25 | //    const phone=page.getByLabel('Phone');
  26 | //    await expect(phone).toBeVisible();
  27 | //    await phone.fill('+91 1234567898');
  28 | //    await expect(phone).toHaveValue('+91 1234567898');
  29 | //    const address=page.getByLabel('Address');
  30 | //    await address.fill('2001/a wing \n hanuman apartment');
  31 | //    await expect(address).toHaveValue('2001/a wing \n hanuman apartment');
  32 | // })
  33 | // test('3. Radio Button (Gender) Validation',async({page})=>
  34 | // {
  35 | //    const male=page.getByLabel('Male',{exact:true});
  36 | //    const female=page.getByLabel('Female',{exact:true});
  37 | //    await expect(male).toBeVisible();
  38 | //    await expect(male).toBeEnabled();
  39 | //    await expect(female).toBeEnabled();
  40 | //    await female.check();
  41 | //    await expect(female).toBeChecked();
  42 | //    await expect(male).not.toBeUndefined();
  43 | // })
  44 | 
  45 | //  test('4.Checkbox (Days) Validation',async({page})=>{
  46 | //   const suncheck=page.getByRole('checkbox',{name:'Sun'});
  47 | //   await suncheck.check();
  48 | //   await page.waitForTimeout(3000);
  49 | //  })
  50 | 
  51 | //  test('5.Checkbox (Days) Validation',async({page})=>{
  52 | //    const allday= ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  53 | //    for(const day of allday)
  54 | //    {
  55 | //      const checkbox=page.getByLabel(day);
  56 | //      await checkbox.check();
  57 | //      await page.waitForTimeout(3000);
  58 | //  }
  59 | //  })
  60 | 
  61 | // test('6.Checkbox (Days) Validation',async({page})=>{
  62 | //    const allday= ['Mon','Tue','Wed','Thu'];
  63 | //    for(const day of allday)
  64 | //    {
  65 | //      const checkbox=page.getByLabel(day);
  66 | //      await checkbox.check();
  67 | //      await page.waitForTimeout(3000);
  68 | //    }
  69 | // })
  70 | // test('7.Checkbox (Days) Validation by index',async({page})=>{
  71 | //   const allday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  72 | // const index = [1, 3, 6];
  73 | 
  74 | // for (const i of index) {
  75 | //   await page.getByLabel(allday[i]).check();
  76 | //   await page.waitForTimeout(3000);
  77 | // }
  78 | // })
  79 | // test('8.Checkbox (Days) Validation only friday',async({page})=>{
  80 | //    const friday=page.getByLabel('Fri');
  81 | //    await friday.check();
  82 | //    await page.waitForTimeout(3000);
  83 | // })
  84 | //  test('9. Locate Submit button.',async({page})=>{
  85 | //     const submitbutton = page.locator('form').getByRole('button', { name: /submit/i });
  86 | //     await expect(submitbutton).toBeVisible();
  87 | //    await expect(submitbutton).toBeEnabled();
  88 | //    await submitbutton.click();
  89 | //    await page.waitForTimeout(3000);
  90 | // })
  91 |  test('10. Leave all fields empty and click Submit.',async({page})=>{  
  92 |  const submitbutton = page.getByRole('button', { name: 'Submit' });
> 93 |      await expect(submitbutton).toBeVisible();
     |                                 ^ Error: expect(locator).toBeVisible() failed
  94 |      await expect(submitbutton).toBeEnabled();
  95 |      await submitbutton.click();
  96 |  })
  97 | })
  98 | 
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangePimSearch.spec.ts >> search for an employee in the PIM module
- Location: tests\orangePimSearch.spec.ts:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Employee Information', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Employee Information', { exact: true }) with timeout 5000ms
  - waiting for getByText('Employee Information', { exact: true })

```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('search for an employee in the PIM module', async ({ page }) => {
  4  |   test.setTimeout(60000); // give the slow demo site 60s instead of 30s
  5  | 
  6  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  7  |   await page.getByPlaceholder('Username').fill('Admin');
  8  |   await page.getByPlaceholder('Password').fill('admin123');
  9  |   await page.getByRole('button', { name: 'Login' }).click();
  10 | 
  11 |  
  12 |   await expect(page).toHaveURL(/\/dashboard\/index/);
  13 | 
  14 |   await page.getByRole('link', { name: 'PIM' }).click();
  15 |   
  16 |   await expect(
  17 |     page.getByText('Employee Information', { exact: true })
> 18 |   ).toBeVisible();
     |     ^ Error: expect(locator).toBeVisible() failed
  19 | 
  20 |   const firstEmployee = page.locator('.oxd-table-body .oxd-table-row').first();
  21 |   await expect(firstEmployee).toBeVisible();
  22 |   const cells = firstEmployee.locator('.oxd-table-cell');
  23 |   const firstName = (await cells.nth(2).innerText()).trim();
  24 |   const lastName = (await cells.nth(3).innerText()).trim();
  25 |   const employeeName = `${firstName} ${lastName}`;
  26 | 
  27 |  const employeeNameInput = page.getByPlaceholder('Type for hints...').first();
  28 | await employeeNameInput.fill(firstName);
  29 | const option = page.getByRole('option', { name: new RegExp(firstName, 'i') }).first();
  30 | await expect(option).toBeVisible();
  31 | await option.click();
  32 | await page.getByRole('button', { name: 'Search' }).click();
  33 |  await expect(
  34 |   page.locator('.oxd-table-body .oxd-table-row').filter({ hasText: firstName }).first()
  35 | ).toBeVisible();
  36 | });
  37 | 
```
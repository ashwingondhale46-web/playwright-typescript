# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangePimSearch.spec.ts >> search for an employee in the PIM module
- Location: tests\orangePimSearch.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'PIM' })
    - waiting for "https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"

```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('search for an employee in the PIM module', async ({ page }) => {
  4  |   await page.goto('https://opensource-demo.orangehrmlive.com');
  5  | 
  6  |   await page.getByPlaceholder('Username').fill('Admin');
  7  |   await page.getByPlaceholder('Password').fill('admin123');
  8  |   await page.getByRole('button', { name: 'Login' }).click();
  9  | 
> 10 |   await page.getByRole('link', { name: 'PIM' }).click();
     |                                                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
  11 |   await expect(
  12 |     page.getByText('Employee Information', { exact: true })
  13 |   ).toBeVisible();
  14 | 
  15 |   const firstEmployee = page.locator('.oxd-table-body .oxd-table-row').first();
  16 |   await expect(firstEmployee).toBeVisible();
  17 |   const cells = firstEmployee.locator('.oxd-table-cell');
  18 |   const firstName = (await cells.nth(2).innerText()).trim();
  19 |   const lastName = (await cells.nth(3).innerText()).trim();
  20 |   const employeeName = `${firstName} ${lastName}`;
  21 | 
  22 |  const employeeNameInput = page.getByPlaceholder('Type for hints...').first();
  23 | await employeeNameInput.fill(firstName);
  24 | const option = page.getByRole('option', { name: new RegExp(firstName, 'i') }).first();
  25 | await expect(option).toBeVisible();
  26 | await option.click();
  27 | await page.getByRole('button', { name: 'Search' }).click();
  28 |  await expect(
  29 |   page.locator('.oxd-table-body .oxd-table-row').filter({ hasText: firstName }).first()
  30 | ).toBeVisible();
  31 | });
  32 | 
```
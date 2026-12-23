import { expect, test } from '@playwright/test';

test.skip('search for an employee in the PIM module', async ({ page }) => {
  test.setTimeout(60000); // give the slow demo site 60s instead of 30s

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

 
  await expect(page).toHaveURL(/\/dashboard\/index/);

  await page.getByRole('link', { name: 'PIM' }).click();
  
  await expect(
  page.getByRole('heading', { name: 'Employee Information' })
).toBeVisible({ timeout: 15000 });

const firstEmployee = page.locator('.oxd-table-body .oxd-table-row').first();
await expect(firstEmployee).toBeVisible({ timeout: 15000 });
  
  
  const cells = firstEmployee.locator('.oxd-table-cell');
  const firstName = (await cells.nth(2).innerText()).trim();
  const lastName = (await cells.nth(3).innerText()).trim();
  const employeeName = `${firstName} ${lastName}`;

 const employeeNameInput = page.getByPlaceholder('Type for hints...').first();
const searchTerm = firstName.split(' ')[0]; // avoids spaces like "123445 34"
await employeeNameInput.fill(searchTerm);

const option = page.getByRole('option').first();
await expect(option).toBeVisible({ timeout: 15000 });
await option.click();
await page.getByRole('button', { name: 'Search' }).click();
 await expect(
  page.locator('.oxd-table-body .oxd-table-row').filter({ hasText: firstName }).first()
).toBeVisible();
});

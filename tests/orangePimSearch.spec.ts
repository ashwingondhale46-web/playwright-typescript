import { expect, test } from '@playwright/test';

test('search for an employee in the PIM module', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com');

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('link', { name: 'PIM' }).click();
  await expect(
    page.getByText('Employee Information', { exact: true })
  ).toBeVisible();

  const firstEmployee = page.locator('.oxd-table-body .oxd-table-row').first();
  await expect(firstEmployee).toBeVisible();
  const cells = firstEmployee.locator('.oxd-table-cell');
  const firstName = (await cells.nth(2).innerText()).trim();
  const lastName = (await cells.nth(3).innerText()).trim();
  const employeeName = `${firstName} ${lastName}`;

  const employeeNameInput = page.getByPlaceholder('Type for hints...').first();
  await employeeNameInput.fill(employeeName);
  await page.getByRole('option', { name: employeeName, exact: true }).click();
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(
    page.locator('.oxd-table-body .oxd-table-row').filter({ hasText: employeeName })
  ).toBeVisible();
});

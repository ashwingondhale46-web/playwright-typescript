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

Locator: locator('.oxd-table-body .oxd-table-row').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.oxd-table-body .oxd-table-row').first() with timeout 5000ms
  - waiting for locator('.oxd-table-body .oxd-table-row').first()

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "PIM" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: John user
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Employee Information" [level=5]
- button ""
- separator
- text: Employee Name
- textbox "Type for hints..."
- text: Employee Id
- textbox
- text: Employment Status -- Select --  Include Current Employees Only  Supervisor Name
- textbox "Type for hints..."
- text: Job Title -- Select --  Sub Unit -- Select -- 
- separator
- button "Reset"
- button "Search"
- button " Add"
- table
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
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
  17 |   page.getByRole('heading', { name: 'Employee Information' })
  18 | ).toBeVisible({ timeout: 15000 });
  19 | 
  20 |   const firstEmployee = page.locator('.oxd-table-body .oxd-table-row').first();
> 21 |   await expect(firstEmployee).toBeVisible();
     |                               ^ Error: expect(locator).toBeVisible() failed
  22 |   
  23 |   const cells = firstEmployee.locator('.oxd-table-cell');
  24 |   const firstName = (await cells.nth(2).innerText()).trim();
  25 |   const lastName = (await cells.nth(3).innerText()).trim();
  26 |   const employeeName = `${firstName} ${lastName}`;
  27 | 
  28 |  const employeeNameInput = page.getByPlaceholder('Type for hints...').first();
  29 | const searchTerm = firstName.split(' ')[0]; // avoids spaces like "123445 34"
  30 | await employeeNameInput.fill(searchTerm);
  31 | 
  32 | const option = page.getByRole('option').first();
  33 | await expect(option).toBeVisible({ timeout: 15000 });
  34 | await option.click();
  35 | await page.getByRole('button', { name: 'Search' }).click();
  36 |  await expect(
  37 |   page.locator('.oxd-table-body .oxd-table-row').filter({ hasText: firstName }).first()
  38 | ).toBeVisible();
  39 | });
  40 | 
```
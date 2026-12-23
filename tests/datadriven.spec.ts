import { test, expect } from "@playwright/test";
import fs from 'fs';
import * as XLSX from 'xlsx';
import path from 'path';

const excelpath = path.join(__dirname, '..', 'excel workbooks', 'Book1.xlsx');
const workbook = XLSX.readFile(excelpath);
const SHOP = workbook.SheetNames[0];
const worksheet = workbook.Sheets[SHOP];
const logindata:any = XLSX.utils.sheet_to_json(worksheet);
console.log(logindata);


for(const [index, {username,password,validity}] of logindata.entries())
{
    test(`Login test ${index + 1} for ${username}`, async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator("#Email").fill(username);
    await page.locator("#Password").fill(password);
    await page.locator("input.button-1.login-button").click();
    await page.waitForTimeout(3000);
    if(validity ==='valid')
    {
        await expect(page.locator(".account").nth(0)).toBeVisible();
    }
    else
    {
      await expect(
  page.locator("div.validation-summary-errors, span.field-validation-error").first()
).toBeVisible();
};
});
}


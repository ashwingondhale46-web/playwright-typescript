# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: datadriven.spec.ts >> Login test 3 for tanaygondhale@gmail.com
- Location: tests\datadriven.spec.ts:16:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('div.validation-summary-errors').filter({ hasText: 'The credentials provided are invalid' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('div.validation-summary-errors').filter({ hasText: 'The credentials provided are invalid' }) with timeout 5000ms
  - waiting for locator('div.validation-summary-errors').filter({ hasText: 'The credentials provided are invalid' })

```

```yaml
- link "Tricentis Demo Web Shop":
  - /url: /
  - img "Tricentis Demo Web Shop"
- list:
  - listitem:
    - link "Register":
      - /url: /register
  - listitem:
    - link "Log in":
      - /url: /login
  - listitem:
    - link "Shopping cart (0)":
      - /url: /cart
  - listitem:
    - link "Wishlist (0)":
      - /url: /wishlist
- status
- textbox: Search store
- button "Search"
- list:
  - listitem:
    - link "Books":
      - /url: /books
  - listitem:
    - link "Computers":
      - /url: /computers
  - listitem:
    - link "Electronics":
      - /url: /electronics
  - listitem:
    - link "Apparel & Shoes":
      - /url: /apparel-shoes
  - listitem:
    - link "Digital downloads":
      - /url: /digital-downloads
  - listitem:
    - link "Jewelry":
      - /url: /jewelry
  - listitem:
    - link "Gift Cards":
      - /url: /gift-cards
- strong: Categories
- list:
  - listitem:
    - link "Books":
      - /url: /books
  - listitem:
    - link "Computers":
      - /url: /computers
  - listitem:
    - link "Electronics":
      - /url: /electronics
  - listitem:
    - link "Apparel & Shoes":
      - /url: /apparel-shoes
  - listitem:
    - link "Digital downloads":
      - /url: /digital-downloads
  - listitem:
    - link "Jewelry":
      - /url: /jewelry
  - listitem:
    - link "Gift Cards":
      - /url: /gift-cards
- strong: Manufacturers
- list:
  - listitem:
    - link "Tricentis":
      - /url: /tricentis
- strong: Newsletter
- text: "Sign up for our newsletter:"
- textbox
- button "Subscribe"
- heading "Welcome, Please Sign In!" [level=1]
- strong: New Customer
- text: By creating an account on our website you will be able to shop faster, be up to date on an orders status, and keep track of the orders you have previously made.
- button "Register"
- strong: Returning Customer
- text: Login was unsuccessful. Please correct the errors and try again.
- list:
  - listitem: No customer account found
- text: "Email:"
- textbox "Email:": tanaygondhale@gmail.com
- text: "Password:"
- textbox "Password:"
- checkbox "Remember me?"
- text: Remember me?
- link "Forgot password?":
  - /url: /passwordrecovery
- button "Log in"
- heading "About login / registration" [level=2]
- paragraph: Put your login / registration information here. You can edit this in the admin site.
- heading "Information" [level=3]
- list:
  - listitem:
    - link "Sitemap":
      - /url: /sitemap
  - listitem:
    - link "Shipping & Returns":
      - /url: /shipping-returns
  - listitem:
    - link "Privacy Notice":
      - /url: /privacy-policy
  - listitem:
    - link "Conditions of Use":
      - /url: /conditions-of-use
  - listitem:
    - link "About us":
      - /url: /about-us
  - listitem:
    - link "Contact us":
      - /url: /contactus
- heading "Customer service" [level=3]
- list:
  - listitem:
    - link "Search":
      - /url: /search
  - listitem:
    - link "News":
      - /url: /news
  - listitem:
    - link "Blog":
      - /url: /blog
  - listitem:
    - link "Recently viewed products":
      - /url: /recentlyviewedproducts
  - listitem:
    - link "Compare products list":
      - /url: /compareproducts
  - listitem:
    - link "New products":
      - /url: /newproducts
- heading "My account" [level=3]
- list:
  - listitem:
    - link "My account":
      - /url: /customer/info
  - listitem:
    - link "Orders":
      - /url: /customer/orders
  - listitem:
    - link "Addresses":
      - /url: /customer/addresses
  - listitem:
    - link "Shopping cart":
      - /url: /cart
  - listitem:
    - link "Wishlist":
      - /url: /wishlist
- heading "Follow us" [level=3]
- list:
  - listitem:
    - link "Facebook":
      - /url: http://www.facebook.com/nopCommerce
  - listitem:
    - link "Twitter":
      - /url: https://twitter.com/nopCommerce
  - listitem:
    - link "RSS":
      - /url: /news/rss/1
  - listitem:
    - link "YouTube":
      - /url: http://www.youtube.com/user/nopCommerce
  - listitem:
    - link "Google+":
      - /url: https://plus.google.com/+nopcommerce
- text: Powered by
- link "nopCommerce":
  - /url: http://www.nopcommerce.com/
- text: Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import fs from 'fs';
  3  | import * as XLSX from 'xlsx';
  4  | import path from 'path';
  5  | 
  6  | const excelpath = path.join(__dirname, '..', 'excel workbooks', 'Book1.xlsx');
  7  | const workbook = XLSX.readFile(excelpath);
  8  | const SHOP = workbook.SheetNames[0];
  9  | const worksheet = workbook.Sheets[SHOP];
  10 | const logindata:any = XLSX.utils.sheet_to_json(worksheet);
  11 | console.log(logindata);
  12 | 
  13 | 
  14 | for(const [index, {username,password,validity}] of logindata.entries())
  15 | {
  16 |     test(`Login test ${index + 1} for ${username}`, async({page})=>{
  17 |     await page.goto("https://demowebshop.tricentis.com/login");
  18 |     await page.locator("#Email").fill(username);
  19 |     await page.locator("#Password").fill(password);
  20 |     await page.locator("input.button-1.login-button").click();
  21 |     await page.waitForTimeout(3000);
  22 |     if(validity ==='valid')
  23 |     {
  24 |         await expect(page.locator(".account").nth(0)).toBeVisible();
  25 |     }
  26 |     else
  27 |     {
> 28 |         await expect(page.locator("div.validation-summary-errors").filter({ hasText: 'The credentials provided are invalid' })).toBeVisible();
     |                                                                                                                                 ^ Error: expect(locator).toBeVisible() failed
  29 |     }
  30 | });
  31 | };
  32 | 
  33 | 
  34 | 
```
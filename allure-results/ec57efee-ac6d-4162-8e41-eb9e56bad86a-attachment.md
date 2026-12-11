# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pomtest.spec.ts >> DemoBlaze Test >> Sign up page test
- Location: tests\pomtest.spec.ts:11:9

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Sign up successful."
Received string:    "This user already exist."
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | import { SignUpPage } from './pages/SignUpPage';
  3  | 
  4  | test.describe("DemoBlaze Test",()=>{
  5  |     test.beforeEach(async({page})=>{
  6  |        await page.goto("https://www.demoblaze.com/")
  7  |     })
  8  |     test.afterEach(async({page})=>{
  9  |        await page.close();
  10 |     })
  11 |     test("Sign up page test",async({page})=>{
  12 |         const signUpPage = new SignUpPage(page);
  13 |         const alertMessage= await signUpPage.signUp("testingpw9010","testingpw3");
> 14 |          expect(alertMessage).toContain("Sign up successful.");
     |                               ^ Error: expect(received).toContain(expected) // indexOf
  15 |     })
  16 | })
  17 | 
```
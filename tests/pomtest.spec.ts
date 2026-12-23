import {expect, test} from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';

test.describe("DemoBlaze Test",()=>{
    test.beforeEach(async({page})=>{
       await page.goto("https://www.demoblaze.com/")
    })
    test.afterEach(async({page})=>{
       await page.close();
    })
    test("Sign up page test",async({page})=>{
        const signUpPage = new SignUpPage(page);
        const alertMessage= await signUpPage.signUp("testingpw9010","testingpw3");
         expect(alertMessage).toContain("This user already exist.");
    })
})

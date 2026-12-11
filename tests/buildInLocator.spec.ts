import {test,expect} from "@playwright/test";

test("verify that we are on Playwright Locators page",async({page})=>
{
 await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");
 let title: string= await page.title();
 console.log(title);
 await expect(title).toEqual("Playwright Locators Demo");
 await page.waitForTimeout(5000);
 const uniquelocator=page.getByText("Special: Unique text identifier");
 await expect(uniquelocator).toBeVisible();
 const pwlocators= page.getByText("You can practice using various Playwright locators on this page.")
 await expect(pwlocators).toBeVisible();
 const listitemLocators =page.getByText("List item 1");
 await expect(listitemLocators).toBeVisible();
 await page.close();
})

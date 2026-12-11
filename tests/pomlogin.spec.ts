        import {test,expect} from "@playwright/test";
        import { loginpage } from "./pages/loginpage";

        test.describe('demoblaze login test',()=>{
        
            test.beforeEach(async({page})=>{
            await page.goto('https://www.demoblaze.com/');
            })

            test.afterEach(async({page})=>{
            await page.close();
            })

            test("login test page",async({page})=>{
                const loginPage= new loginpage(page);
                await loginPage.login("testingpw9010","testingpw3");
                const validuser= page.locator("#nameofuser");
                await expect(validuser).toContainText('Welcome testingpw9010');
            })

        })
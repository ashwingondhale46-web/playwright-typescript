import {Page,Locator} from "@playwright/test";

export class loginpage
{
    private readonly page: Page
    private readonly loginlink: Locator
    private readonly usernameinput: Locator
    private readonly passwordinput: Locator
    private readonly loginbutton: Locator

    constructor(page:Page)
    {
        this.page= page;
        this.loginlink= this.page.locator("#login2");
        this.usernameinput= this.page.locator("#loginusername");
        this.passwordinput= this.page.locator("#loginpassword");
        this.loginbutton= this.page.getByRole('button',({name:'Log in'}));
    }
    async navigateloginlink()
    {
       await this.loginlink.click();
    }

    async fillusernameinput(username:string)
    {
       await this.usernameinput.fill(username);
    }

    async fillpasswordinput(password:string)
    {
        await this.passwordinput.fill(password);
    }

    async submitlogin()
    {
        await this.loginbutton.click();
    }

    async login(username:string,password:string)
    {
       await this.navigateloginlink();
       await this.fillusernameinput(username);
       await this.fillpasswordinput(password);
       await this.submitlogin();
       
    }
}  

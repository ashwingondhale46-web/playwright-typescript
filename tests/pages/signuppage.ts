import { Page,Locator } from "@playwright/test";

export class SignUpPage
{
    // Defining Properties
    private readonly page: Page;
    private readonly signUpLink : Locator;  
    private readonly userNameInput : Locator;
    private readonly passwordInput :Locator;
    private readonly signUpButton : Locator;
    //Initialize 
    constructor(page:Page)
    {
        this.page = page;
        this.signUpLink = this.page.getByRole('link',({name:'Sign up',exact:true}));
        this.userNameInput = this.page.locator("#sign-username");
        this.passwordInput = this.page.locator("#sign-password");
        this.signUpButton = this.page.locator("div.modal-footer button",{hasText:'Sign up'});
    }
    //reusable action
    async navigateTiSignUpLink()
    {
        await this.signUpLink.click();
    }

     async fillUserNameInput(username:string)
    {
        await this.userNameInput.clear();
        await this.userNameInput.fill(username);
    }

    async fillpasswordInput(password:string)
    {
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    async submitSignup()
    {
        await this.signUpButton.click();
    }

    async signUp(username:string,password:string) : Promise<string>
    {
        await this.navigateTiSignUpLink();
        await this.fillUserNameInput(username);
        await this.fillpasswordInput(password);
        const dialog = this.page.waitForEvent('dialog');
        await this.submitSignup();

        const d = await dialog;
        const msg = d.message();
       await d.accept();

        return msg;
    }
}

import {Page,Locator,expect} from "@playwright/test";

export class homepage
{
    private readonly Page :Page
    private readonly productlink: Locator
    private readonly addtocart: Locator
    private readonly cartlink: Locator

   constructor(page:page)
   {
      this.page= page;
      this.productlink= this.Page.getByRole('link',({name:"prod.html?idp_=3"}));
      this.addtocart= this.Page.getByRole('button',({name:'Add to cart'}));
      this.cartlink=this.Page.locator("#cartur");
   }

   async navigateproductlink()
   {
      await this.productlink.click();
    }

    async addproduct()
    {
        await this.addtocart.click();
    }

    async clickcartlink()
    {
        await this.cartlink.click();
    }

    async homelink()
    {
        await this.navigateproductlink();
        await this.addproduct();
        await this.clickcartlink();
        

    }
}


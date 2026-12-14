import {Page,Locator} from "@playwright/test";

export class ProductCategory{

    private readonly page:Page;
    private readonly Women:Locator;
    private readonly Men:Locator;
    private readonly Kids:Locator;
    private readonly Dress:Locator;
    private readonly Tops:Locator;
    private readonly Saree:Locator;
    private readonly Tshirt:Locator;
    private readonly Jeans:Locator;
    private readonly KidsDress:Locator;
    private readonly KidsTshirts:Locator;

    constructor(page:Page){
        this.page=page;
        this.Women=page.getByRole("link",{name:'Women'}).first();
        this.Men=page.getByRole("link",{name:'MEN'}).first();
        this.Kids=page.getByRole("link",{name:'KIDS'}).first();
        this.Dress=page.getByRole("link",{name:'Dress'}).first();
        this.Tops=page.getByRole("link",{name:'Tops'}).first();
        this.Saree=page.getByRole("link",{name:'Saree'}).first();
        this.Tshirt=page.getByRole("link",{name:'Tshirts'}).first();
        this.Jeans=page.getByRole("link",{name:'Jeans'}).first();
        this.KidsDress=page.getByRole("link",{name:'Dress'}).nth(1);
        this.KidsTshirts=page.getByRole("link",{name:'Tshirts'}).nth(1);

    }

    async WomenCategory(){
        await this.Women.isVisible();
        await this.Women.click();
        await this.Dress.isVisible();
        await this.Tops.isVisible();
        await this.Saree.isVisible();
    }

    async DressCategory(){
        await this.Women.click();
        await this.Dress.click();
    }







}
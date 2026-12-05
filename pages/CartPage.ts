import{Page,Locator, expect} from "@playwright/test";

export class cartPage{

    private readonly page:Page;
    private readonly rows:Locator;
    private readonly cartProduct:Locator;
    private readonly cartDescription:Locator;
    private readonly cartPrice:Locator;
    private readonly cartQunatity:Locator;
    private readonly cartTotal:Locator;
    private readonly cartDelete:Locator;
    private readonly proceedToCheckOut:Locator;
    private readonly RegisterLogin:Locator;
    private readonly Continue:Locator;
    private readonly AddressDetails:Locator;
    private readonly PlaceOrder:Locator;
    private readonly qtyDelete:Locator;

    constructor(page:Page){
        this.page=page;
        this.rows=page.locator("#cart_info_table");
        this.cartProduct=page.locator(".cart_product");
        this.cartDescription=page.locator(".cart_description");
        this.cartPrice=page.locator(".cart_price");
        this.cartQunatity=page.locator(".cart_quantity");
        this.cartTotal=page.locator(".cart_total");
        this.cartDelete=page.locator(".cart_delete");
       // this.proceedToCheckOut=page.getByRole("link",{name:'Proceed To Checkout',exact:true}); 
        this.proceedToCheckOut=page.getByText("Proceed To Checkout"); 
      // this.RegisterLogin=page.locator(".modal-body").getByRole("link",{name:'Register / Login'}).nth(1);
        this.RegisterLogin=this.page.locator('.modal-body a[href="/login"]');
        this.Continue=page.getByRole("link",{name:'Continue'}).first();
        this.AddressDetails=page.locator("#address_delivery");
        this.PlaceOrder=page.getByRole("link",{name:'Place Order'});
        this.qtyDelete=page.locator(" .cart_quantity_delete");
        
    }

    async verifyRow(ProductID:number ,description:string,price:string,qty:string,total:string){
        const product = this.page.locator(`#product-${ProductID}`);  
    await expect(product.locator('.cart_description')).toContainText(description);
    await expect(product.locator('.cart_price')).toHaveText(price);
    await expect(product.locator('.cart_quantity')).toHaveText(qty);
    await expect(product.locator('.cart_total')).toHaveText(total);
    }

    async checkOut(){
        await this.proceedToCheckOut.click();
    }

    async CountOfProduct(number:number){
        await expect(this.cartProduct).toHaveCount(number);
    }

    async Register(){
        await this.RegisterLogin.click();
    }
    
    async ClickOnContinue(){
        await this.Continue.click();
    }
    async ProceedToCheckout(){
        await this.proceedToCheckOut.click();
    }

    async DeliveryAdress(name:string,address:string,city:string,state:string,postcode:string,country:string,phone:string){
        const delivery = this.page.locator("#address_delivery");
    await expect(delivery.locator(".address_firstname")).toHaveText(name);
    await expect (delivery.locator(".address_address1").nth(1)).toHaveText(address);
    await expect(delivery.locator(".address_city")).toHaveText(city);
    await expect(delivery.locator(".address_state")).toHaveText(state);
    await expect(delivery.locator(".address_postcode")).toHaveText(postcode);
    await expect(delivery.locator(".address_country")).toHaveText(country);
    await expect(delivery.locator(".address_phone")).toHaveText(phone);
    }

    async ClickRegisterLogin(){
        await this.RegisterLogin.click();
    }

    async PlaceOrderClick(){
        await this.PlaceOrder.click();
    }

    async RemoveFromCart(){
        await this.qtyDelete.click();
    }
}
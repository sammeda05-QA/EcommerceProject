import {Page,Locator,expect} from "@playwright/test";

export class PaymentPage{
    private readonly page:Page;
    private readonly NameOnCard:Locator;
    private readonly CardNumber:Locator;
    private readonly CVC:Locator;
    private readonly ExpirationMonth:Locator;
    private readonly ExpirationYear:Locator
    private readonly PayAndConfirmOrder:Locator;
    private readonly PaySuccessMessage:Locator;
    private readonly Continue:Locator;
    private readonly DownloadInvoice:Locator;

    constructor(page:Page){
        this.page=page;
        this.NameOnCard=page.locator('//input[@name="name_on_card"]');
        this.CardNumber=page.locator('//input[@name="card_number"]');
        this.CVC=page.locator('//input[@name="cvc"]').first();
        this.ExpirationMonth=page.locator('//input[@name="expiry_month"]');
        this.ExpirationYear=page.getByPlaceholder("YYYY");
        this.PayAndConfirmOrder=page.getByRole("button",{name:'Pay and Confirm Order'});
        this.PaySuccessMessage=page.getByText("Order Placed!");
        this.Continue=page.getByRole("link",{name:'Continue'}).first();
        this.DownloadInvoice=page.getByRole("link",{name:'Download Invoice'});

    }

    async PaymentDetails(name:string,cardNumber:string,cvc:string,expMonth:string,expYear:string){ 
        await this.NameOnCard.fill(name);
        await this.CardNumber.fill(cardNumber);
        await this.CVC.fill(cvc);
        await this.ExpirationMonth.fill(expMonth);
        await this.ExpirationYear.fill(expYear);
        await this.PayAndConfirmOrder.click();
        
    }

}
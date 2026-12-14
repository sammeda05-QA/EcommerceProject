import {Page,Locator,expect} from "@playwright/test";

export class brandsPage{

    private readonly page:Page;
    private readonly HNM:Locator;
    private readonly Madame:Locator;
    private readonly MastHarbor:Locator;
    private readonly BabyHug:Locator;
    private readonly AllenSollyJr:Locator;
    private readonly KookieKids:Locator;
    private readonly Biba:Locator;
 
    constructor(page:Page) {
        this.page=page;
        this.HNM=page.getByRole("link",{name:'H&M'}).first();
        this.Madame=page.getByRole("link",{name:'H&M'}).first();
        this.MastHarbor=page.getByRole("link",{name:'H&M'}).first();
        this.BabyHug=page.getByRole("link",{name:'H&M'}).first();
        this.AllenSollyJr=page.getByRole("link",{name:'H&M'}).first();
        this.KookieKids=page.getByRole("link",{name:'H&M'}).first();
        this.Biba=page.getByRole("link",{name:'H&M'}).first();
        
    }






}
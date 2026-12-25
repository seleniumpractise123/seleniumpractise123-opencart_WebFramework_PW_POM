import { Locator, Page } from "@playwright/test";

export class BasePage {

    protected readonly page: Page;
    //common locators across all pages:
    private readonly logo: Locator;
    private readonly searchBox: Locator;
    private readonly searchIcon: Locator;
    private readonly footerLinks: Locator;
    private readonly currency: Locator;
    private readonly cartButton: Locator;


    constructor(page: Page){
        this.page = page;
        this.logo = page.getByAltText('naveenopencart');
        this.searchBox = page.getByPlaceholder('Search');
        this.searchIcon = page.locator('div#search button');
        this.currency = page.locator('#form-currency');
        this.footerLinks = page.locator('footer a');
        this.cartButton = page.locator('div#cart button');
    }

    //Common locators / functionalities / actions
     async isLogoVisible(): Promise<boolean> {
        return this.logo.isVisible();
     }

     async isSearchBoxVisible(): Promise<boolean> {
        return this.searchBox.isVisible();
     }

     async isCurrencyBoxVisible(): Promise<boolean> {
        return this.currency.isVisible();
     }

     async isCartButtonVisible(): Promise<boolean> {
        return this.cartButton.isVisible();
     }

     async getPageFootersCount(): Promise<number> {
        return this.footerLinks.count();
     }

     async getPageFooters(): Promise<string[]> {
        return this.footerLinks.allInnerTexts();
     }

     //page level generic methods:
     async getPageTitle(): Promise<String> {
        return await this.page.title();
     }

     getCurrecyTitle(): string {
       return this.page.url();
     }

     async waitForPageLoad() {
        await this.page.waitForLoadState('load');
     }
    
     async takeScreenshot(name: string) {
        return await this.page.screenshot({
            fullPage: true,
            path: `reports/screenshot/${name}.png`
        })
     }

     
     

}
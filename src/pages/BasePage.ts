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

}
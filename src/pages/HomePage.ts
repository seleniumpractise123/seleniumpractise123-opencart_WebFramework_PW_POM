import { BasePage } from "./BasePage";
import type { Locator, Page } from "@playwright/test";

export class HomePage extends BasePage {

    //Private Locators: 
    private readonly logoutLink: Locator;
    private readonly headers: Locator;
    private readonly search: Locator;
    private readonly searchButton: Locator;
    
    //const.... of the class: init the locators
    constructor(page: Page){
        super(page);
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.headers = page.getByRole('heading', { level: 2 });
        this.search = page.getByRole('textbox', { name: 'Search' });
        this.searchButton = page.locator('div#search button');
    }

    //public page actions(methods) / behaviour

    async getHomePageTitle(): Promise<string> {
        return await this.page.title();
    }

    async isLogoutLinkExist(): Promise<boolean> {
        return await this.logoutLink.isVisible();
    }

    async getHomePageHeaders(): Promise<string[]> {
        return await this.headers.allInnerTexts();
    }

    async doSearch(searchkey: string): Promise<void> {
        console.log(`search key: ${searchkey}`);
        await this.search.fill(searchkey);
        await this.searchButton.click();
    }

    
}
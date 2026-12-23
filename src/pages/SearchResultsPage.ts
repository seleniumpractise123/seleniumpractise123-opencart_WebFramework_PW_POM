
import { BasePage } from "./BasePage";
import type { Locator, Page } from "@playwright/test";

export class SearchResultsPage extends BasePage {

    //Private Locators: 
    private readonly searchResults: Locator;
    
    
    //const.... of the class: init the locators
    constructor(page: Page){
        super(page);
        this.searchResults = page.locator('div.product-layout');  
    }

    //public page actions(methods) / behaviour

    async getProductSearchsCount(): Promise<number> {
        return await this.searchResults.count();
    }

    async selectProduct(productName: string): Promise<void> {
        await this.page.getByRole('link', { name: productName, exact: true}).first().click();
    }
}

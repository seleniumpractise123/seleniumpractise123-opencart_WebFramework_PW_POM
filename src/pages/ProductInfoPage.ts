
import { BasePage } from "./BasePage";
import type { Locator, Page } from "@playwright/test";

export class HomePage extends BasePage {

    //Private Locators: 
    private readonly headers: Locator;
    private readonly productImages: Locator;
    private readonly productMetaData: Locator;
    private readonly productPricing: Locator;
    private map: Map<string, string | number>;
    
    //const.... of the class: init the locators
    constructor(page: Page){
        super(page);
        this.headers = page.getByRole('heading', { name: 'MacBook Pro', level: 1 });
        this.productImages = page.locator('div#content li img');
        this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li');
        this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li');
        this.map = new Map<string, string | number>();
    }

    //public page actions(methods) / behaviour
    async getProductHeader(): Promise<string> {
        return await this.headers.innerText();
    }

    async getProductHImagesCount(): Promise<number> {
        return await this.productImages.count();
    }

    async getProductInfo(): Promise<Map<string, string | number>> {
        this.map.set('ProductHeader', await this.getProductHeader());
        this.map.set('ProductImages', await this.getProductHImagesCount());
        await this.getProductMetaData();
        await this.getProductPricingData();
        return this.map;
    }

    //Brand: Apple
    //Product Code: Product 18
    //Reward Points: 800
    //Availablity: Out of Stock
    private async getProductMetaData(): Promise<void> {
        let metData = await this.productMetaData.allInnerTexts();
        for(let data of metData){
            let meta = data.split(' : ');
            let metaKey = meta[0].trim();
            let metaVal = meta[1].trim();
            this.map.set(metaKey, metaVal);
        }
    }

    //$2,000.00
    //Ex Tax: $2,000.00
    private async getProductPricingData(): Promise<void> {
        let priceData = await this.productPricing.allInnerTexts();
        let productPrice = priceData[0].trim();
        let exTaxPrice = priceData[1].split(' : ')[1].trim();
        this.map.set('ProductPrice ==>', productPrice);
        this.map.set('ExTaxPrice ==>', exTaxPrice);
        
    }
    

    
}
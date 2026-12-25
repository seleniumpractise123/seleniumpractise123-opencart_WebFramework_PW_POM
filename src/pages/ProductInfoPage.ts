
import { BasePage } from "./BasePage";
import type { Locator, Page } from "@playwright/test";

export class ProductInfoPage extends BasePage {

    //Private Locators: 
    private readonly headers: Locator;
    private readonly productImages: Locator;
    private readonly productMetaData: Locator;
    private readonly productPricing: Locator;
    private readonly productMap = new Map<string, string |number>();
    
    //const.... of the class: init the locators
    constructor(page: Page){
        super(page);
        this.headers = page.getByRole('heading', { name: 'MacBook Pro', level: 1 });
        this.productImages = page.locator('div#content li img');
        this.productMetaData = page.locator('div#content ul.list-unstyled:nth-of-type(1) li');
        this.productPricing = page.locator('div#content ul.list-unstyled:nth-of-type(2) li');
        //this.map = new Map<string, string | number | null>();
    }

    //public page actions(methods) / behaviour
    async getProductHeader(): Promise<string> {
        return await this.headers.innerText();
    }

    async getProductImagesCount(): Promise<number> {
        //await this.page.waitForTimeout(4000);
        await this.productImages.first().waitFor({ state: 'visible' });
        return await this.productImages.count();
    }

    /***
     * @return this method is retuning the actual product data: header, images, metadata, pricing data
     */
    async getProductInfo(): Promise<Map<string, string | number>> {
        this.productMap.set('header', await this.getProductHeader());
        this.productMap.set('imagecount', await this.getProductImagesCount());
        await this.getProductMetaData();
        await this.getProductPricingData();
        return this.productMap;
    }

    //Brand: Apple
    //Product Code: Product 18
    //Reward Points: 800
    //Availablity: Out of Stock
    private async getProductMetaData(): Promise<void> {
    let productMetaData: string[] = await this.productMetaData.allInnerTexts();
    
    for (let data of productMetaData) {

        if (!data || !data.includes(':')) {
            console.log('Invalid metadata:', data);
            continue;
        }

        let metadata: string[] = data.split(':');

        let metaKey = metadata[0]?.trim() ?? '';
        let metaVal = metadata[1]?.trim() ?? '';

        if (metaKey && metaVal) {
            this.productMap.set(metaKey, metaVal);
        }

        console.log('Product metadata:', metaKey, metaVal);
    }
}

    //$2,000.00
    //Ex Tax: $2,000.00
    
private async getProductPricingData(): Promise<void> {

    // Wait until pricing elements are visible
    await this.productPricing.first().waitFor({ state: 'visible' });

    // Get product pricing details
    let priceData: string[] = await this.productPricing.allInnerTexts();

    console.log('Original Price Data:', priceData);

    // Validate product price
    let productPrice = priceData[0]?.trim() ?? '';

    // Validate Ex-Tax price
    let exTaxPrice = priceData[1]?.split(':')[1]?.trim() ?? '';

    // Store values in Map
    if (productPrice) {
        this.productMap.set('ProductPrice ==>', productPrice);
    }

    if (exTaxPrice) {
        this.productMap.set('ExTaxPrice ==>', exTaxPrice);
        
    }

    console.log('Product Price:', productPrice);
    console.log('Ex-Tax Price:', exTaxPrice);
}

    

    
}
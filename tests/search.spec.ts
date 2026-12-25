import { count } from 'node:console';
import { test , expect } from '../src/fixtures/pagefixtures';
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin('testautomationplaywrightpomsessionlearning@gamil.com', 'automationTester@123');
})

const productData = CsvHelper.readCsv('src/data/products.csv');
for(const row of productData){
    test(`verify search results count - ${row.searchkey} - ${row.productname}` , async ({ homePage, searchresultspage }) =>{
    await homePage.doSearch(row.searchkey);
    expect(await searchresultspage.getProductSearchsCount()).toBe(Number(row.resultcount));
     });
}

for(const row of productData){
    test(`verify user is able to land on the product page - ${row.searchkey} - ${row.productname}` , async ({ homePage, searchresultspage, page }) =>{
    await homePage.doSearch(row.searchkey);
    await searchresultspage.selectProduct(row.productname);
    expect(await page.title()).toBe(row.productname);
     });
}

test( 'comp logo exists on product page test', async ( { basePage })=> {
  expect(await basePage.isLogoVisible()).toBeTruthy();
});

test( 'footers exist on product page test', async ( { basePage })=> {
  expect(await basePage.getPageFootersCount()).toBe(16);
});
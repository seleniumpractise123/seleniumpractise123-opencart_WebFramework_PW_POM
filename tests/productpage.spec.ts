import { test , expect } from '../src/fixtures/pagefixtures';

test.beforeEach(async ( { loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin('testplaywrightpomsessionlearning123@test.com', 'test123');
})

test( 'comp logo exists on product page test', async ( { basePage })=> {
  expect(await basePage.isLogoVisible()).toBeTruthy();
});

test( 'footers exist on product page test', async ( { basePage })=> {
  expect(await basePage.getPageFootersCount()).toBe(16);
});

test(' verify product images count', async ({ homePage, searchresultspage, productInfoPage}) => {

    await homePage.doSearch('macbook');
    await searchresultspage.selectProduct('MacBook Pro');
    let imgCount = await productInfoPage.getProductImagesCount();
    console.log('total images: ', imgCount);
    expect(imgCount).toBe(4);
});

test('verify product images count', async ({ homePage, searchresultspage, productInfoPage }) =>{
    await homePage.doSearch('macbook');
    await searchresultspage.selectProduct('MacBook Pro');
    let actualProductInfoMap = await productInfoPage.getProductInfo();
    console.log('Actual Product Details: ', actualProductInfoMap);
    expect.soft(actualProductInfoMap.get('header'))
    .toBe('MacBook Pro');

expect.soft(actualProductInfoMap.get('Brand'))
    .toBe('Apple');

expect.soft(actualProductInfoMap.get('Product Code'))
    .toBe('Product 18');

expect.soft(actualProductInfoMap.get('Reward Points'))
    .toBe('800');

expect.soft(actualProductInfoMap.get('ProductPrice ==>'))
    .toBe('$2,000.00');

expect.soft(actualProductInfoMap.get('ExTaxPrice ==>'))
    .toBe('$2,000.00');
    

});


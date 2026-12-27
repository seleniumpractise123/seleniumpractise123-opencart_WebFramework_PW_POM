
//import process from 'process';
//declare const process: { env: { USERNAME?: string; PASSWORD?: string } };
import { test , expect } from '../src/fixtures/pagefixtures';
import { CsvHelper } from '../src/utils/CsvHelper';
import { ExcelHelper } from '../src/utils/ExcelHelper';
import { JsonHelper } from '../src/utils/JsonHelper';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();

})

test('login page title test', async ({ loginPage }) =>{

    //const pageTitle = await loginPage.getLoginPageTitle();
    const pageTitle = await loginPage.getPageTitle();
    console.log('login page title::::', pageTitle);
    expect(pageTitle).toBe('Account Login');

});

test('forgot pwd link exist test', async ({ loginPage }) =>{

    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();

});

test( 'comp logo exists on product page test', async ( { basePage })=> {
  expect(await basePage.isLogoVisible()).toBeTruthy();
});

test( 'footers exist on product page test', async ( { basePage })=> {
  expect(await basePage.getPageFootersCount()).toBe(16);
});

test('user is able to login to app test', async ({ loginPage, homePage  }) =>{

    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    //await loginPage.doLogin('testautomationplaywrightpomsessionlearning@gamil.com','automationTester@123');
     expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
     //expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
     expect.soft(await homePage.getPageTitle()).toBe('My Account');
});

//sequence mode -- only 1 test is running with test data one by ine using testData from fixture
test('login to app using wrong credentials with Data driven test', async ({ loginPage, testData }) => {

    for(let row of testData){
        await loginPage.doLogin(row.username, row.password);
        expect.soft(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }
});

//DD_2: without fixtures, parallel mode. read csv data directly and loop the test method row wise...
let testData = CsvHelper.readCsv('src/data/loginData.csv');

for(let row of testData){
    test(`invalid login test with - ${row.username} - ${row.password}` , async ( { loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect.soft(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    });
}

//MS excel - office latest
//xlsx format
//maintenance
let loginTestData = ExcelHelper.readExcel('src/data/OpenCartTestData.xlsx','login');

for(let row of loginTestData){
    test(`invalid login test with - ${row.username} - ${row.password}` , async ( { loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect.soft(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    });
}


let loginJSONData = JsonHelper.readJson("src/data/logindata.json");

for(let row of loginJSONData){
    test(`invalid login test with JSON data - ${row.username} - ${row.password}` , async ( { loginPage }) => {
        await loginPage.doLogin(row.username, row.password);
        expect.soft(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    });
}




import { expect, test } from "playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { HomePage }  from "../src/pages/HomePage";

let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin('testplaywrightpomsessionlearning123@test.com', 'test123');
    homePage = new HomePage(page);
})

test('home page title test', async ({ }) =>{
    const pageTitle = await homePage.getHomePageTitle();
    console.log('Home page title::::', pageTitle);
    expect(pageTitle).toBe('My Account');

});

test('logout link exist test', async ({ }) =>{

    expect(await homePage.isLogoutLinkExist()).toBeTruthy();

});

test('home page hearders exists test', async ({ }) =>{

    let alHeaders = await homePage.getHomePageHeaders();
    console.log('home page headers: ', alHeaders);
    expect.soft(alHeaders).toHaveLength(4);
    expect.soft(alHeaders).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ])

});








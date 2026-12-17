

declare const process: { env: { USERNAME?: string; PASSWORD?: string } };
import { test , expect } from '../src/fixtures/pagefixtures';


test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();

})

test('login page title test', async ({ loginPage }) =>{

    const pageTitle = await loginPage.getLoginPageTitle();
    console.log('login page title::::', pageTitle);
    expect(pageTitle).toBe('Account Login');

});

test('forgot pwd link exist test', async ({ loginPage }) =>{

    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();

});

test('user is able to login to app test', async ({ loginPage, homePage  }) =>{

    await loginPage.doLogin(process.env.USERNAME!, process.env.PASSWORD!);
     expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
     expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
});

test('login to app using wrong credentials with Data driven test', async ({ loginPage, testData }) => {

    for(let row of testData){
        loginPage.doLogin(row.username, row.password);
        expect.soft(await loginPage.isInvalidLoginErrorDisplayed()).toBeTruthy();
    }
});




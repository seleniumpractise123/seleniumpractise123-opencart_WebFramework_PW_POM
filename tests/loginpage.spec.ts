import { expect, test } from "playwright/test";
import { LoginPage } from "../src/pages/LoginPage";



test('login page title test', async ({ page }) =>{

    let loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    const pageTitle = await loginPage.getLoginPageTitle();
    console.log('login page title::::', pageTitle);
    expect(pageTitle).toBe('Account Login');

});

test('forgot pwd link exist test', async ({ page }) =>{

    let loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    expect(await loginPage.isForgotPwdLinkExist()).toBeTruthy();

});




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

   await loginPage.doLogin('testplaywrightpomsessionlearning123@test.com', 'test123');
   expect(await homePage.isLogoutLinkExist()).toBeTruthy();
   

});




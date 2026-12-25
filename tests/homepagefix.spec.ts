import { test , expect } from '../src/fixtures/pagefixtures';

test.beforeEach(async ( { loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin('testplaywrightpomsessionlearning123@test.com', 'test123');
})

test('home page title test', async ({ homePage }) =>{
    //const pageTitle = await homePage.getHomePageTitle();
    const pageTitle = await homePage.getPageTitle();
    console.log('Home page title::::', pageTitle);
    expect(pageTitle).toBe('My Account');

});

test('logout link exist test', async ({ homePage }) =>{

    expect(await homePage.isLogoutLinkExist()).toBeTruthy();

});

test('home page hearders exists test', async ({ homePage }) =>{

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








import { test , expect } from '../src/fixtures/pagefixtures';

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goToLoginPage();
    await loginPage.doLogin('testautomationplaywrightpomsessionlearning@gamil.com', 'automationTester@123');
})

test('verify search with product test', async ({ homePage }) =>{
    

});
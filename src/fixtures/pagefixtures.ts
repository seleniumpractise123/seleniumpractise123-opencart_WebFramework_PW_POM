
import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CsvHelper } from '../utils/CsvHelper';
import { SearchResultsPage } from '../pages/SearchResultsPage';

//define types for page fixtures:
type pageFixtures = {
    loginPage: LoginPage,
    homePage: HomePage,
    searchresultspage: SearchResultsPage;
    testData: Record<string, string>[]
    
};

//extend playwright base test:
export let test = baseTest.extend<pageFixtures> ({
    
    loginPage: async ({ page }, use) => {
          let loginPage = new LoginPage(page);
          await use(loginPage);
    },

    homePage: async ({ page }, use) => {
          let homePage = new HomePage(page);
          await use(homePage);
    },

    searchresultspage: async ({ page }, use) => {
          let searchresultspage = new SearchResultsPage(page);
          await use(searchresultspage);
    },

    testData: async ( { }, use) => {
        let testData = CsvHelper.readCsv('src/data/loginData.csv');
        await use(testData);
    }

});

export { expect } from '@playwright/test';
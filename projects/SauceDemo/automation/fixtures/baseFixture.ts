import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/loginPage';
//import { InventarioPage } from '../pages/inventarioPage';

type SauceDemoFixtures = {
    loginPage: LoginPage;
    //inventarioPage: InventarioPage;
};

export const test = base.extend<SauceDemoFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    //inventarioPage: async ({ page }, use) => {
    //    await use(new InventarioPage(page));
    //},

});

export { expect } from '@playwright/test';
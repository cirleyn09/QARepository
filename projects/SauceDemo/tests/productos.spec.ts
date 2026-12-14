import { test, expect } from '@playwright/test';



test.describe('Inventario', () => {


    test('Visualizar el listado de productos', {
        tag: ['@regression'],
    },
        async ({ page }) => {

            await test.step('Cuando inicio sesion con credenciales validas', async () => {
                await page.goto('https://www.saucedemo.com/');
                await page.locator('[data-test="username"]').click();
                await page.locator('[data-test="username"]').fill('standard_user');
                await page.locator('[data-test="password"]').click();
                await page.locator('[data-test="password"]').fill('secret_sauce');
                await page.locator('[data-test="login-button"]').click();
                await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(await page.locator('[data-test="inventory-item-description"]').first()).toBeVisible();
            });
        });



});


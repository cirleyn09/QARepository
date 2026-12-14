import { test, expect } from '@playwright/test';



test.describe('Login', () => {


    test('Login exitoso', {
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
            });

            await test.step('Entonces debo ver la pagina de inventario', async () => {
                await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

            });
        });

    test('Contraseña incorrecta', {
        tag: ['@regression'],
    },
        async ({ page }) => {

            await test.step('Cuando inicio sesion con credenciales validas', async () => {
                await page.goto('https://www.saucedemo.com/');
                await page.locator('[data-test="username"]').click();
                await page.locator('[data-test="username"]').fill('standard_user');
                await page.locator('[data-test="password"]').click();
                await page.locator('[data-test="password"]').fill('wrong_password');
                await page.locator('[data-test="login-button"]').click();
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(page.locator('[data-test="error"]'), 'Epic sadface: Username and password do not match any user in this service').toBeVisible();
            });
        });

    test('Usuario bloqueado', {
        tag: ['@regression'],
    },
        async ({ page }) => {

            await test.step('Cuando inicio sesion con credenciales validas', async () => {
                await page.goto('https://www.saucedemo.com/');
                await page.locator('[data-test="username"]').click();
                await page.locator('[data-test="username"]').fill('locked_out_user');
                await page.locator('[data-test="password"]').click();
                await page.locator('[data-test="password"]').fill('secret_sauce');
                await page.locator('[data-test="login-button"]').click();
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(page.locator('[data-test="error"]'), 'Epic sadface: Sorry, this user has been locked out.').toBeVisible();
            });
        });

    test('Usuario vacío', {
        tag: ['@regression'],
    },
        async ({ page }) => {

            await test.step('Cuando inicio sesion con credenciales validas', async () => {
                await page.goto('https://www.saucedemo.com/');
                await page.locator('[data-test="password"]').click();
                await page.locator('[data-test="password"]').fill('secret_sauce');
                await page.locator('[data-test="login-button"]').click();
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(page.locator('[data-test="error"]'), 'Epic sadface: Username is required').toBeVisible();
            });
        });


    test('Contraseña vacía', {
        tag: ['@regression'],
    },
        async ({ page }) => {

            await test.step('Cuando inicio sesion con credenciales validas', async () => {
                await page.goto('https://www.saucedemo.com/');
                await page.locator('[data-test="username"]').click();
                await page.locator('[data-test="username"]').fill('standard_user');
                await page.locator('[data-test="login-button"]').click();
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(page.locator('[data-test="error"]'), 'Epic sadface: Password is required').toBeVisible();
            });
        });



});


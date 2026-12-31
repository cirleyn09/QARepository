import { test, expect } from '../automation/fixtures/baseFixture';
import { USERS, LOGIN_ERRORS } from '../automation/data/users';



test.describe('SauceDemo - Login', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.goto();
    });

    test('Login exitoso', {
        tag: ['@regression'],
    },
        async ({ loginPage, page }) => {

            await test.step('Cuando inicio sesion con credenciales validas', async () => {
                await loginPage.login(USERS.standard.username, USERS.standard.password);
            });

            await test.step('Entonces debo ver la pagina de inventario', async () => {
                await expect(page).toHaveURL(/\/inventory\.html$/);
                //await expect(inventarioPage.title).toHaveText('Products');

            });
        });

    test('Contraseña incorrecta', {
        tag: ['@regression'],
    },
        async ({ loginPage }) => {

            await test.step('Cuando inicio sesion con passsword incorrecto', async () => {
                await loginPage.login(
                    USERS.wrongPassword.username,
                    USERS.wrongPassword.password
                );
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(loginPage.invalidCredentialsErrorMessage).toHaveText(LOGIN_ERRORS.invalidCredentials);
            });
        });

    test('Usuario bloqueado', {
        tag: ['@regression'],
    },
        async ({ loginPage }) => {

            await test.step('Cuando inicio sesion con usuario bloqueado', async () => {
                await loginPage.login(
                    USERS.locked.username,
                    USERS.locked.password
                );
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(loginPage.invalidCredentialsErrorMessage).toHaveText(LOGIN_ERRORS.lockedUser);
            });
        });

    test('Usuario vacío', {
        tag: ['@regression'],
    },
        async ({ loginPage }) => {

            await test.step('Cuando inicio sesion con usuario vacio', async () => {
                await loginPage.login(
                    USERS.emptyUsername.username,
                    USERS.emptyUsername.password
                );

            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(loginPage.invalidCredentialsErrorMessage).toHaveText(LOGIN_ERRORS.usernameRequired);
            });
        });


    test('Contraseña vacía', {
        tag: ['@regression'],
    },
        async ({ loginPage }) => {

            await test.step('Cuando inicio sesion con contraseña vacia', async () => {
                await loginPage.login(
                    USERS.emptyPassword.username,
                    USERS.emptyPassword.password
                );
            });

            await test.step('Entonces debo ver un mensaje de error', async () => {
                await expect(loginPage.invalidCredentialsErrorMessage).toHaveText(LOGIN_ERRORS.passwordRequired);

            });
        });



});


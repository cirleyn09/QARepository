
import { test as setup, expect } from '@playwright/test';
import path from 'node:path';

setup('Autenticar usuario', async ({ page, browserName }) => {

    // Obtener las credenciales desde las variables de entorno
    const email = process.env.PRACTICE_QA_EMAIL;
    const password = process.env.PRACTICE_QA_PASSWORD;

    // Validar que las credenciales estén configuradas
    if (!email || !password) {
        throw new Error(
            'Faltan las variables de entorno PRACTICE_QA_EMAIL o PRACTICE_QA_PASSWORD'
        );
    }

    // Generar el archivo de autenticación según el navegador
    const authFile = path.resolve(
        'playwright',
        '.auth',
        `practiceqa-${browserName}.json`
    );

    // Navegar a la página de login
    await page.goto('/login');

    // Ingresar credenciales
    await page.getByTestId('login-email').fill(email);

    await page.getByTestId('login-password').fill(password);

    // Iniciar sesión
    await page.getByTestId('login-submit').click();

    // Validar que la autenticación fue exitosa
    await expect(
        page.getByRole('button', { name: 'Logout' })
    ).toBeVisible();

    // Guardar el estado de autenticación
    await page.context().storageState({
        path: authFile,
    });

    console.log(`Autenticación exitosa en ${browserName}`);
    console.log(`Sesión guardada en: ${authFile}`);

});

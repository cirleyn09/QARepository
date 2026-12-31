import { Locator, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly userNameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly invalidCredentialsErrorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userNameInput = page.getByTestId('username');
        this.passwordInput = page.getByTestId('password');
        this.loginButton = page.getByTestId('login-button');
        this.invalidCredentialsErrorMessage = page.getByTestId('error');
    }

    async goto(): Promise<void> {
        await this.page.goto('/');
    }

    async login(
        username: string,
        password: string
    ): Promise<void> {
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}
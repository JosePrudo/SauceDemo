import { Locator, Page } from '@playwright/test';

import { StepReporter } from '../support/StepReporter';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page, reporter: StepReporter) {
        super(page, reporter);
        this.usernameInput = page.getByTestId('username');
        this.passwordInput = page.getByTestId('password');
        this.loginButton = page.getByTestId('login-button');
    }

    async open(): Promise<void> {
        await this.step('Abrir la página de login de SauceDemo', () => this.page.goto('/'));
    }

    async enterUsername(username: string): Promise<void> {
        await this.step(`Ingresar el usuario "${ username }"`, () => this.usernameInput.fill(username));
    }

    async enterPassword(password: string): Promise<void> {
        await this.step('Ingresar la contraseña', () => this.passwordInput.fill(password));
    }

    async submit(): Promise<void> {
        await this.step('Hacer clic en el botón "Login"', () => this.loginButton.click());
    }

    async loginAs(username: string, password: string): Promise<void> {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.submit();
    }
}

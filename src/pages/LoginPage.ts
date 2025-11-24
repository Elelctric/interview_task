import { expect, test, type Page, Locator } from "@playwright/test";

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async login() {
        await test.step('Login with creditionals', async () => {
            const loginInput = this.page.locator('input[name="login"]');
            const passwordInput = this.page.locator('input[name="password"]');
            const loginButton = this.page.locator('button', { hasText: 'Войти' });

            await loginInput.fill('dawn87@cancer-treatment.xyz');
            await passwordInput.fill('@test123');
           
            await Promise.all ([
                this.page.waitForResponse(response => response.url().includes('GetGraphDataResult') && response.status() === 200),
                this.page.waitForResponse(response => response.url().includes('GetFilteredDataResult') && response.status() === 200),
                await loginButton.click(),
            ])
            
        });
    }

}

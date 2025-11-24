import { expect, test, type Page, Locator } from "@playwright/test";

export class AdminPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async checkLawDepartmentVersion (version: string) {
        await test.step(`Check that "Право(Департамент)" app version is ${version}`, async () => {
            const lawDepartmentApp = this.page.locator('.ui-table-body', 
                { has: this.page.locator('.b-shell_applications-title_text', 
                    { hasText: 'Право(Департамент)'})});

            const lawDepartmentAppDescription = (await lawDepartmentApp.locator('.b-shell_applications-description').innerText()).split(' /')[0];

            expect.soft(lawDepartmentAppDescription, `"Право(Департмент)" app version should be ${version}`).toContain(`Версия ${version}`);
            
        })
    }
}
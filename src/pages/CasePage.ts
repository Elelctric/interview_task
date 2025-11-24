import { expect, test, type Page, Locator } from "@playwright/test";
import { CaseTypes } from "./CustomTypes/CaseTypes";

export class CasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async createCase(caseName: string, caseType: CaseTypes) {

        return await test.step(`Create case with "${caseName}" case name and open it on the new tab`, async () => {
            const popupWindow = this.page.locator('.b-popup');
            const floatingButton = this.page.locator('.b-floating_button');
            const nameInput = this.page.locator('input[name="Name"]');
            const caseTypeInput = this.page.locator('input[name="ProjectType"]');

            await floatingButton.click();
            
            await Promise.all([
                popupWindow.waitFor(),
                await floatingButton.locator('.b-floating_button-icon_list-item-wrapper', 
                { has: this.page.locator('.b-floating_button-tooltip', 
                    { hasText: 'Создать дело (Д)' })}).click(),
            ])

            await nameInput.fill(caseName);
            await caseTypeInput.fill(caseType);
            await this.page.locator('.b-autocomplete-item_container').click();

            const [caseDetailsPage] = await Promise.all([
                this.page.waitForEvent('popup'),
                this.page.locator('button', { hasText: 'Добавить' }).click(),
            ])

            return caseDetailsPage
            
        })
    }
}
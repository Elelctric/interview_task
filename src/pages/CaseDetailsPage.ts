import { expect, test, type Page, Locator } from "@playwright/test";
import { OrganizationNames } from "./CustomTypes/OrganizationNames";

export class CaseDetailsPage {
    readonly page: Page;
    private readonly metaBlock: Locator;
    private readonly organizationInput: Locator;
    private readonly taxpayerIdInput: Locator;
    private readonly registrationNumberInput: Locator;
    private readonly isPlaintiffCheckbox: Locator;
    private readonly isDefendantCheckbox: Locator;
    private readonly isAnotherParticipant: Locator;
    private readonly dateFilterInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.metaBlock = this.page.locator('common-meta-block');
        this.organizationInput = this.metaBlock.locator('input[placeholder="Организация для отслеживания"]');
        this.taxpayerIdInput = this.metaBlock.locator('input[placeholder="ИНН"]');
        this.registrationNumberInput = this.metaBlock.locator('input[placeholder="ОГРН"]');
        this.isPlaintiffCheckbox = this.page.locator('#checkbox_24');
        this.isDefendantCheckbox = this.page.locator('#checkbox_26');
        this.isAnotherParticipant = this.page.locator('#checkbox_28');
        this.dateFilterInput = this.metaBlock.locator('input[placeholder="Не отслеживать дела с датой регистрации ранее"]');
    }

    async fillInOrganization(organizationName: OrganizationNames) {
        await test.step(`Fill in organization name with "${organizationName}"`, async () => {

            await this.organizationInput.click();
            await Promise.all([
                this.page.waitForResponse(response => response.url().includes('DependentEntities') && response.status() === 200),
                await this.page.locator('.b-autocomplete-item_container', { hasText: organizationName}).click(),
            ])
            
        })
    }

    async checkAllCheckboxes() {
        await test.step('Check all checkboxes', async () => {
            
            await this.isPlaintiffCheckbox.check({ force: true });
            await this.isDefendantCheckbox.check({ force: true });
            await this.isAnotherParticipant.check({ force: true });

            expect.soft(this.isPlaintiffCheckbox,'"Является истцом" checkbox should be checked').toBeChecked();
            expect.soft(this.isDefendantCheckbox,'"Является ответчиком" checkbox should be checked').toBeChecked();
            expect.soft(this.isAnotherParticipant,'"Любой иной тип участия" checkbox should be checked').toBeChecked();
        })
    }
    
    async saveCase() {
        await test.step('Save case', async () => {
            const notificationText = this.page.locator('.b-noty-text-title')
            
            await Promise.all([
                this.page.waitForResponse(response => response.url().includes('UpdateProjectSummary') && response.status() === 200),
                await this.page.locator('.save').click(),
            ])

            expect.soft(await notificationText.innerText(), 'Notification text should be "Данные сохранены"').toEqual('Данные сохранены');
            await this.page.locator('button', { hasText: 'Закрыть' }).click()
            await this.page.locator('b-noty_body').waitFor({ state: 'hidden' });

        });
    }
    
    async archivenDeleteCase() {
        await test.step('Archive and delete case', async () => {
            const dropDownMenu = this.page.locator('.case-card-tab-content common-actions-dropdown-component');

            await dropDownMenu.click();
            await Promise.all([
                this.page.waitForResponse(response => response.url().includes('Archive') && response.status() === 200),
                await this.page.locator('common-actions-dropdown-option', { hasText: 'Архивировать' }).click(),
            ])
            

            await dropDownMenu.click();
            await this.page.locator('common-actions-dropdown-option', { hasText: 'Удалить' }).click(); 
            await Promise.all([
                this.page.waitForResponse(response => response.url().includes('DeleteProject') && response.status() === 200),
                await this.page.locator('common-dialog-button', { hasText: 'Удалить' }).click()
            ])
            
        })
    }
    
    async checkEmptyInputsnCheckboxes() {
        await test.step('Check that inputs/checkboxes in "Параметры мониторинга" are empty/unchecked', async () => {
            
            //inputs
            expect.soft(await this.organizationInput.inputValue(), '"Организация для отслеживания" input should be empty').toEqual('');
            expect.soft(await this.taxpayerIdInput.inputValue(), '"ИНН" input should be empty').toEqual('');
            expect.soft(await this.registrationNumberInput.inputValue(), '"ОГРН" input should be empty').toEqual('');
            expect.soft(await this.dateFilterInput.inputValue(),'"Не отслеживать дела с датой регистрации ранее" input should be empty').toEqual('');

            //checkboxes
            expect.soft(this.isPlaintiffCheckbox,'"Является истцом" checkbox should be unchecked').not.toBeChecked();
            expect.soft(this.isDefendantCheckbox,'"Является ответчиком" checkbox should be unchecked').not.toBeChecked();
            expect.soft(this.isAnotherParticipant,'"Любой иной тип участия" checkbox should be unchecked').not.toBeChecked();
        })
    }

    async checkTaxpayerIdnRegistrationNumber(taxpayerId: string, registrationNumber: string) {
        await test.step('Check that taxpayer id and registration number are correct', async () => {
            const taxpayerIdActual = (await this.taxpayerIdInput.evaluate((element) => element.getAttribute('title')))?.split('\n')[1]
            const registrationNumberActual = (await this.registrationNumberInput.evaluate((element) => element.getAttribute('title')))?.split('\n')[1]
            expect.soft(taxpayerIdActual, `"ИНН" should be "${taxpayerId}"`).toEqual(taxpayerId);
            expect.soft(registrationNumberActual, `"ОГРН" should be "${registrationNumber}"`).toEqual(registrationNumber);
        })
    }
}
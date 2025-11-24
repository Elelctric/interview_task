import { expect, test, type Page, Locator } from "@playwright/test";
import { SiteSections } from "./CustomTypes/SiteSection";

export class CommonPage {
    readonly page: Page;
    private readonly loaderCover: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loaderCover = this.page.locator('.b-common_content_loader-body_overflow');
    }

    async open () {
        await test.step('Open page', async () => {

            await this.page.goto('https://test-aqa.demo.case.one/')
            
        });
    }

    //todo навигация, когда сайдбар скрыт
    async navigateTo(sectionName: SiteSections) {
        await test.step (`Navigate to "${sectionName}" section`, async () => {
        
        const sidebarMenu = this.page.locator('.b-sidebar-menu-container menu');
        const pageHeader = this.page.locator('.b-content-header-page-title');
        
        await sidebarMenu.locator('a', { hasText: sectionName}).click();
        await this.loaderCover.waitFor({ state: 'hidden' });

        switch (sectionName) {
            case 'Администрирование':
               expect.soft(await pageHeader.innerText(), `Site section should be ${sectionName}`).toContain('Приложения'); 
               break;
        
            case 'Подписки':
                expect.soft(await this.page.locator('.b-content-header-breadcrumbs-link').innerText(), `Site section should be ${sectionName}`).toContain(sectionName)
                break;
               
            case 'Календарь':
                break; //todo найти способ определять страницу календаря правильно
            
            default:
                expect.soft(await pageHeader.innerText(), `Site section should be ${sectionName}`).toContain(sectionName);
                break;
        }

        });
    }

    async checkAvailableSections() {
        await test.step('Check that available sections in correct order', async () => {

            const sections =  this.page.locator('menu .b-sidebar-menu-text');

            expect.soft(sections, 'Sections should be in correct order').toHaveText(["Пульс", "Задачи", "События", "Календарь", "Дела", "Корреспонденция", 
                "Мониторинг", "Подписки", "Финансы", "Отчеты", "Документы", "Контакты", "Администрирование"], { ignoreCase: true });

            
        });
    }

    async checkUnavailableSection(sectionName: string) {
        await test.step(`Check that "${sectionName}" is not available`, async () => {
            const unvailableSection = this.page.locator('menu .b-sidebar-menu-text', { hasText: sectionName});
            
            expect.soft(unvailableSection, `"${sectionName}" should not be visible`).toBeHidden();
        })
    }
    
}

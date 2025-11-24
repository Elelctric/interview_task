import { expect, test, type Page, Locator } from "@playwright/test";
import { CommonPage } from "./CommonPage";
import { LoginPage } from "./LoginPage";
import { AdminPage } from "./AdminPage";
import { CasePage } from "./CasePage";
import { CaseDetailsPage } from "./CaseDetailsPage";

export class PublicSite {
    readonly page: Page;
    commonPage: CommonPage;
    loginPage: LoginPage;
    adminPage: AdminPage;
    casePage: CasePage;
    caseDetailsPage: CaseDetailsPage

    constructor (page: Page) {
        this.page = page;
        this.commonPage = new CommonPage(page);
        this.loginPage = new LoginPage(page);
        this.adminPage = new AdminPage(page);
        this.casePage = new CasePage(page);
        this.caseDetailsPage = new CaseDetailsPage(page);
    }
}
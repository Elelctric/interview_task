import { test } from '@playwright/test';
import { PublicSite } from '../pages/PublicSite';
import { generateCaseName } from '../Utils/CaseNameGenerator';

test('First test', async ({ page }) => {
  //Фактическая версия отличается от ожидаемой из предусловий
  test.fail();
  const publicSite = new PublicSite(page);

  await publicSite.commonPage.open();
  await publicSite.loginPage.login();

  await publicSite.commonPage.navigateTo('Администрирование');
  await publicSite.adminPage.checkLawDepartmentVersion('9.0.43'); //фактическая версия 9.1.44
  
});

test('Second test', async ({ page }) => {
  const publicSite = new PublicSite(page);

  await publicSite.commonPage.open();
  await publicSite.loginPage.login();

  await publicSite.commonPage.checkAvailableSections();
  await publicSite.commonPage.checkUnavailableSection('Настройки');

});

test('Third test', async ({ page }) => {
  const caseName = generateCaseName();
  const publicSite = new PublicSite(page);

  await publicSite.commonPage.open();
  await publicSite.loginPage.login();

  await publicSite.commonPage.navigateTo('Подписки');
  const newTab = new PublicSite(await publicSite.casePage.createCase(caseName, 'Подписка на дела судов общей юрисдикции'));
  
  await newTab.caseDetailsPage.checkEmptyInputsnCheckboxes();
  await newTab.caseDetailsPage.fillInOrganization('ООО "ЯНДЕКС"')
  await newTab.caseDetailsPage.checkTaxpayerIdnRegistrationNumber('7736207543', '1027700229193');
  await newTab.caseDetailsPage.checkAllCheckboxes();
  await newTab.caseDetailsPage.saveCase()

  await newTab.caseDetailsPage.archivenDeleteCase(); //из-за невозможности создать два одинаковых дела, удаляю созданное в этом тесте
  
});


const { test, expect } = require('@playwright/test');
const { HomePage } = require('../POM/HomePage');
const testData = require('../Data/testData');

test('verify example home page', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.openHomePage();
  await expect(page).toHaveTitle(new RegExp(testData.homePage.title, 'i'));
  await expect(homePage.heading).toContainText(testData.homePage.heading);
  await homePage.takeScreenshot('home-page');
});

const { test } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test('Homepage sanity', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate();

  // Contact form verification
  await homePage.assertContactFormVisible();

  // Task wording verification
  await homePage.assertBookThisRoomButtonsPresent();

  // Actual UI verification for room booking
  await homePage.assertRoomBookingButtonsPresent();
});
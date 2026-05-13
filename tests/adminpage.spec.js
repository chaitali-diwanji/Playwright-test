const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { AdminLoginPage } = require('../pages/AdminLoginPage');
const { AdminDashboardPage } = require('../pages/AdminDashboardPage');

test('Admin authentication and dashboard verification', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new AdminLoginPage(page);
  const dashboardPage = new AdminDashboardPage(page);

  // Capture room name from public homepage
  await homePage.navigate();
  const publicRoomName = await homePage.getFirstRoomName();

  // Login
  await loginPage.navigate();
  await loginPage.login('admin', 'password');

  // Dashboard assertions
  await dashboardPage.assertRedirectedToDashboard();
  await dashboardPage.assertLogoutButtonVisible();

  // Additional checks
  await dashboardPage.navigateToRooms();
  const adminRoomName = await dashboardPage.getFirstRoomName();

  expect(adminRoomName).toBe(publicRoomName);
});
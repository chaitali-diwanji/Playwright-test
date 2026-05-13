const { expect } = require('@playwright/test');

class AdminDashboardPage {
  constructor(page) {
    this.page = page;
  }

  async assertRedirectedToDashboard() {
    await expect(
      this.page.getByRole('heading', { name: /inbox/i })
    ).toBeVisible();
  }

  async assertLogoutButtonVisible() {
    await expect(
      this.page.getByRole('button', { name: /logout/i })
    ).toBeVisible();
  }

  async navigateToRooms() {
    await this.page.getByRole('link', { name: /rooms/i }).click();
  }

  async getFirstRoomName() {
    return await this.page
      .getByRole('heading', { level: 3 })
      .first()
      .innerText();
  }
}

module.exports = { AdminDashboardPage };
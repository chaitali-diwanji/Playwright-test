class AdminLoginPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/admin');
  }

  async login(username, password) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: /login/i }).click();
  }
}

module.exports = { AdminLoginPage };
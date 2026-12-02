import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  
  readonly page: Page;
  readonly userName: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.getByTestId('login-username');
    this.password = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');
  }

  async login(username: string, password: string) {
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

}
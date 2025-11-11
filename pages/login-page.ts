import { Locator, Page, expect } from '@playwright/test';
import { loginPageData } from '../data/login-page-data';

export class LoginPage {
  readonly page;
  readonly title: Locator;
  readonly userNameField: Locator;
  readonly passwordField: Locator;
  readonly errorMesage: Locator;
  readonly loginButton: Locator;  

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.login_logo');
    this.userNameField = page.getByPlaceholder('Username');
    this.passwordField = page.getByPlaceholder('Password');
    this.errorMesage = page.locator('[data-test="error"]');
    this.loginButton = page.locator('#login-button');
  }
  async checkLoginPageVisibility () { 

};
  async checkLoginPageData () {

};

  async checkTitle() {
    await expect(this.title).toBeVisible();
    await expect(this.title).toHaveText(loginPageData.expectedTitleText);
  }

  async fillInCredentials(username: string, password: string) {
    await this.userNameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginButton.click();
    await expect(this.errorMesage).toBeHidden();
    await expect(this.page).toHaveURL(/.*inventory.html/);
  }

  async fillininvalidCredentials(username: string, password: string) {
    const passwordField = this.page.locator('#password');
    await this.userNameField.fill(username);
    await passwordField.fill(password);
    await this.loginButton.click();
    await expect(this.errorMesage).toBeVisible();
  }

  async clickLoginButton() {
    await expect(this.loginButton).toBeVisible();
    await expect(this.loginButton).toHaveText(loginPageData.expectedLoginButtonText);
    await this.loginButton.click();
    await expect(this.errorMesage).toBeVisible();
  }
}
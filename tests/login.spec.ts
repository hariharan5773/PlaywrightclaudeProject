import { test, expect } from '@playwright/test';
import { PAGE_URLs } from '../constants/pageURL';
import { LoginPage } from '../pages/loginPage';


test('Login as admin user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto(PAGE_URLs.LOGIN.PAGE);
  await loginPage.login('admin', 'password');
});
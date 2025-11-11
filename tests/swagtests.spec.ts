import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { validCredentials } from '../data/login-page-data';
import { invalidCredentials } from '../data/login-page-data';
import { error } from 'console';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
});


//Test1
test('Check if page title is exactly Swag Labs', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.pause();
  await loginPage.checkTitle();
});


//Test2
test('Check login button text and basic functionality', async ({ page }) => {

  await page.pause();
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  
});


//Test3
test('Check the Username field', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await page.pause();
  await loginPage.fillInCredentials(validCredentials.username, validCredentials.password);
  
});


//Test4
test('Check invalid login', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await page.pause();

  await loginPage.fillininvalidCredentials(invalidCredentials.username, invalidCredentials.password);
  await loginPage.loginButton.click();

  await page.waitForTimeout(3000);
});


//Test5
test('Check valid login', async ({ page }) => {
  
  const loginButton = page.locator('#login-button');
  const usernameField = page.locator('#user-name');
  const passwordField = page.locator('#password');
  const productsTitle = page.locator('.title');

  await usernameField.fill('standard_user');
  await passwordField.fill('secret_sauce');
  await loginButton.click();

  await expect(productsTitle).toHaveText('Products');
  await page.waitForTimeout(3000);
});

//Test6
test('Check product sorting by Price (low to high)', async ({ page }) => {
  
  const loginButton = page.locator('#login-button');
  const usernameField = page.locator('#user-name');
  const passwordField = page.locator('#password');
  const sortDropdown = page.locator('.product_sort_container');
  const firstProductPrice = page.locator('.inventory_item_price').first();

  await usernameField.fill('standard_user');
  await passwordField.fill('secret_sauce');
  await loginButton.click();
  
  await sortDropdown.selectOption('lohi'); 
  const priceText = await firstProductPrice.textContent();
  const priceValue = parseFloat(priceText?.replace('$', '') || '0');

  expect(priceValue).toBe(7.99);
});

//Test7
test('Check adding a product to the cart', async ({ page }) => {
  
  const loginButton = page.locator('#login-button');
  const usernameField = page.locator('#user-name');
  const passwordField = page.locator('#password');
  const addToCartButton = page.locator('text=Add to cart').first();
  const cartBadge = page.locator('.shopping_cart_badge');

  await usernameField.fill('standard_user');
  await passwordField.fill('secret_sauce');
  await loginButton.click();
  
  await addToCartButton.click();
  await expect(cartBadge).toHaveText('1');
});
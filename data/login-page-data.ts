import { error } from "console";

export const loginPageData = {
  url: 'https://www.saucedemo.com',
  expectedTitleText: 'Swag Labs',
  expectedLoginButtonText: 'Login',
};
export const validCredentials = {
  username: 'standard_user',
  password: 'secret_sauce',
};
export const invalidCredentials = {
  username: 'invalid_user',
  password: 'invalid_password',
};
export const errorMessageText = {
  expectedErrorMessageText: 'Epic sadface: Username and password do not match any user in this service',
};
export const loginButtonText = {
  expectedLoginButtonText: 'Login',
};

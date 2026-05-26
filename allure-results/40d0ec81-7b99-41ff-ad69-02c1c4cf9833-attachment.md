# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginPage.spec.ts >> User login test
- Location: tests\LoginPage.spec.ts:37:5

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | /**
  2  |  * Test Case: Login with Valid Credentials
  3  |  * 
  4  |  * Tags: @master @sanity @regression
  5  |  * 
  6  |  * Steps:
  7  |  * 1) Navigate to the application URL
  8  |  * 2) Navigate to Login page via Home page
  9  |  * 3) Enter valid credentials and log in
  10 |  * 4) Verify successful login by checking 'My Account' page presence
  11 |  */
  12 | 
  13 | import { test, expect } from '@playwright/test';
  14 | import { HomePage } from '../pages/HomePage';
  15 | import { LoginPage } from '../pages/LoginPage';     
  16 | import { MyAccountPage } from '../pages/MyaccountPage';
  17 | import { TestConfig } from '../test.config';
  18 | 
  19 | let config:TestConfig;
  20 | let homePage:HomePage;
  21 | let loginPage:LoginPage;
  22 | let myAccountPage:MyAccountPage;
  23 | 
  24 | test.beforeEach(async({page})=>{
  25 |     config = new TestConfig();
> 26 |     await page.goto(config.appUrl);
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost/opencart/upload/
  27 |     homePage = new HomePage(page);
  28 |     loginPage = new LoginPage(page);
  29 |     myAccountPage = new MyAccountPage(page);
  30 | })
  31 | 
  32 | // Optional cleanup after each test
  33 | test.afterEach(async ({ page }) => {
  34 |   await page.close(); // Close browser tab (good practice in local/dev run)
  35 | });
  36 | 
  37 | test('User login test',async()=>{
  38 | 
  39 |     //Navigate to Login page via Home page
  40 |     await homePage.clickMyAccount();
  41 |     await homePage.clickLogin();
  42 | 
  43 |     //Enter valid credentials and log in
  44 |     await loginPage.setEmail(config.email);
  45 |     await loginPage.setPassword(config.password);
  46 |     await loginPage.clickLogin();
  47 | 
  48 |     //alternatevly
  49 |     //await loginPage.login(config.email,config.password);
  50 | 
  51 |     //Verify successful login by checking 'My Account' page presence
  52 |     const isLoggedIn=await myAccountPage.isMyAccountPageExists();
  53 |     expect(isLoggedIn).toBeTruthy();
  54 | 
  55 | })
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AccountRegistration.spec.ts >> User registration test 
- Location: tests\AccountRegistration.spec.ts:34:5

# Error details

```
Error: page.goto: Could not connect to server
Call log:
  - navigating to "http://localhost/opencart/upload/", waiting until "load"

```

# Test source

```ts
  1  | /**
  2  |  * Test Case: Account Registration
  3  |  * 
  4  |  * Tags: @master @sanity @regression
  5  |  * 
  6  |  * Steps:
  7  |  * 1) Navigate to application URL 
  8  |  * 2) Go to 'My Account' and click 'Register'
  9  |  * 3) Fill in registration details with random data
  10 |  * 4) Agree to Privacy Policy and submit the form
  11 |  * 5) Validate the confirmation message
  12 |  */
  13 | 
  14 | import { test, expect } from '@playwright/test';
  15 | import { HomePage } from '../pages/HomePage';
  16 | import { RegistrationPage } from '../pages/RegistrationPage';
  17 | import { RandomDataUtil } from '../utils/randomDataGenerator';
  18 | import { TestConfig } from '../test.config';
  19 | 
  20 | let homePage:HomePage;
  21 | let registrationPage:RegistrationPage;
  22 | 
  23 | test.beforeEach(async({page})=>{
  24 |     const config = new TestConfig();
> 25 |     await page.goto(config.appUrl);
     |                ^ Error: page.goto: Could not connect to server
  26 |     homePage = new HomePage(page);
  27 |     registrationPage = new RegistrationPage(page);
  28 | })
  29 | 
  30 | test.afterEach(async({page})=>{
  31 |     await page.close();
  32 | })
  33 | 
  34 | test('User registration test ', async () => {
  35 |     //Go to 'My Account' and click 'Register'
  36 |    
  37 |     await homePage.clickMyAccount();
  38 |     await homePage.clickRegister();
  39 |     
  40 |     //Fill in registration details with random data
  41 |     await registrationPage.setFirstName(RandomDataUtil.getFirstName());
  42 |     await registrationPage.setLastName(RandomDataUtil.getlastName());
  43 |     await registrationPage.setEmail(RandomDataUtil.getEmail());
  44 |     await registrationPage.setTelephone(RandomDataUtil.getPhoneNumber());
  45 | 
  46 |     const password = RandomDataUtil.getPassword();
  47 |     await registrationPage.setPassword(password);
  48 |     await registrationPage.setConfirmPassword(password);
  49 | 
  50 |     await registrationPage.setPrivacyPolicy();
  51 |     await registrationPage.clickContinue();
  52 | 
  53 |     //Validate the confirmation message
  54 | 
  55 |     const confirmationMsg = await registrationPage.getConfirmationMsg();
  56 |     expect(confirmationMsg).toContain('Your Account Has Been Created!')
  57 | 
  58 | 
  59 | })
  60 | 
```
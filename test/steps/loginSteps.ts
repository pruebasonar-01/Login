import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";

import { chromium, Page, Browser, expect} from "@playwright/test";

import {get2FACode} from './2fa.ts';

async function main() {
  const code = await get2FACode("username");
  console.log("El código 2FA es:", code);
}

//main();

let browser: Browser;
let page: Page;

Given('User navigates to the application', async function () {
browser = await chromium.launch({headless:false});
page = await browser.newPage();
await page.goto("https://bookcart.azurewebsites.net/")
    
});


Given('User click on the login link', async function () {
    await page.locator("//span[normalize-space(text())='Login']").click();    
});


Given('User enter the username as {string}', async function (username) {
    await page.locator("input[formcontrolname='username']").fill(username);    
});


Given('User enter the password as {string}', async function (password) {
    await page.locator("input[formcontrolname='password']").fill(password);  
});


Given('User enter the 2FA code as 2FACode', async function (code) {
    await page.locator("input[formcontrolname='2FACode']").fill(code);  
});


Given('User click on the login button', async function () {
    await page.locator("//span[text()='Login']").click();    
});


Given('Login should be success', async function () {
    const text = await page.locator("//span[normalize-space(text())='jhoansusa']").textContent();
    console.log("Username: " + text);
    await browser.close();
});


Given('Login should fail', async function () {
    const failureMessage = page.locator("mat-error.mat-mdc-form-field-error.mat-mdc-form-field-bottom-align");
    await expect(failureMessage).toBeVisible();
    await browser.close();
});


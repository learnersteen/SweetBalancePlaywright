const { Given, When, Then } = require('@cucumber/cucumber');
const { POManager } = require('../../pageobjects/POManager');
const config = require('../../config/config.json');
const { chromium } = require('playwright');

//const { test, expect, playwright } = require('@playwright/test');

let poManager;
let browser, context, page;  // make these accessible to all steps

Given('User launches the browser', async function () {

   browser = await chromium.launch({ headless: false });
   context = await browser.newContext();
   page = await context.newPage();

    poManager = new POManager(page);      // <- pass the correct page
    this.launchPage = poManager.getLaunchPage();

});

When('User enters the SweetBalance {string}', async function (urlKey) {

    const url = config[urlKey] || config.baseUrl; // urlKey = "url" from feature file
    await this.launchPage.launchUrl(url);

         });

Then('User should see app name on the top left', async function () {
           await this.launchPage.validateAppName();
         });

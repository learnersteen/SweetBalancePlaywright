// CommonJS version
// features/support/world.js
const { setWorldConstructor } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const { POManager } = require('../../pageobjects/POManager.js');
const config = require('../../playwright.config.js');

//const useConfig = playwrightConfig.use || {};

class CustomWorld {
  constructor() {
    this.browser = null;
    this.context = null;
    this.page = null;
    this.poManager = null;  
  }

  async launchBrowser() {
    this.browser = await chromium.launch({ headless: config.use.headless });
    this.context = await this.browser.newContext({ viewport: config.use.viewport });
    this.page = await this.context.newPage();
    this.poManager = new POManager(this.page);  // initialize poManager here
  }

 async closeBrowser() {
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
}
}

setWorldConstructor(CustomWorld);

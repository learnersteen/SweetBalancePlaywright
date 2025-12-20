// // // features/support/hooks.js
const { Before, After } = require('@cucumber/cucumber');

Before(async function () {
  await this.launchBrowser(); // uses CustomWorld method
  
});

After(async function (scenario) {


  const maxRetries = 1; 
  if (!this.retries) this.retries = 0;

  // Take screenshot if failed
  if (scenario.result.status === 'FAILED') {
    await this.page.screenshot({ path: `screenshots/${scenario.pickle.name}.png` });

  }

    // Always close browser first
  await this.closeBrowser();

  // Retry if scenario failed
  if (scenario.result.status === 'FAILED' && this.retries < maxRetries) {
    this.retries++;
    console.log(`Retrying scenario: ${scenario.pickle.name}, attempt ${this.retries}`);
    // Return a rejected promise so Cucumber retries
    return Promise.reject(new Error('Triggering retry'));
  }

  // await this.closeBrowser();
});





// const { Before, After, BeforeStep, AfterStep, Status, setDefaultTimeout } = require('@cucumber/cucumber');
// const { chromium, firefox, webkit } = require('playwright');
// const { POManager } = require('../../pageobjects/POManager');

// const config = require('../../config/config.json');

// setDefaultTimeout(config.timeout || 30000);

// // Map browsers
// const browsers = { chromium, firefox, webkit };

// Before(async function () {
//   // Choose browser: env variable or default from config
//   const browserName = process.env.BROWSER || config.defaultBrowser;
//   const browserType = browsers[browserName.toLowerCase()];
//   if (!browserType) throw new Error(`Unsupported browser: ${browserName}`);

//   // Launch browser
//   this.browser = await browserType.launch({ headless: config.use.headless });
//   this.context = await this.browser.newContext({ viewport: config.use.viewport });
//   this.page = await this.context.newPage();


//   this.poManager = new POManager(this.page);
//   this.launchPage = this.poManager.getLaunchPage();
// });

// AfterStep(async function ({ result }) {
//   if (result.status === Status.FAILED && this.page) {
//     const buffer = await this.page.screenshot();
//     this.attach(buffer.toString('base64'), 'image/png');
//     console.log('Screenshot captured for failed step');
//   }
// });

// After(async function () {
//   if (this.page) await this.page.close();
//   if (this.context) await this.context.close();
//   if (this.browser) await this.browser.close();
// });












// const { Before, After, Status } = require('@cucumber/cucumber');
// const { chromium } = require('playwright');
// const config = require('../../config/config.json');
// const { POManager } = require('../../pageobjects/POManager');

// Before(async function ({ pickle }) {
//   console.log(`🚀 Starting scenario: ${pickle.name}`);

//   this.browser = await chromium.launch({
//     headless: config.headless ?? true
//   });

//   this.context = await this.browser.newContext();
//   this.page = await this.context.newPage();

//   this.poManager = new POManager(this.page);
// });

// After(async function ({ result, pickle }) {
//   if (result?.status === Status.FAILED) {
//     const screenshotPath = `screenshots/${pickle.name.replace(/\s+/g, '_')}.png`;
//     const buffer = await this.page.screenshot({ path: screenshotPath });

//     await this.attach(buffer.toString('base64'), 'base64:image/png');
//     console.log(`📸 Screenshot saved: ${screenshotPath}`);
//   }

//   await this.page?.close();
//   await this.context?.close();
//   await this.browser?.close();

//   console.log(`🧹 Finished scenario: ${pickle.name}`);
// });
























// // features/support/hooks.js
// const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');
// const { chromium, firefox, webkit } = require('playwright');
// const config = require('../../config/config.json');
// const { POManager } = require('../../pageobjects/POManager');


// Before(async function () {
//     this.browser = await chromium.launch({ headless: false });
//     this.context = await this.browser.newContext();
//     this.page = await this.context.newPage();

//     this.poManager = new POManager(this.page);
//     this.launchPage = this.poManager.getLaunchPage(); // attach to this
// });


// BeforeStep(function () {
//   // This hook will be executed before all steps in a scenario with tag @foo
// });


//  AfterStep( async function ({result}) {
//     // This hook will be executed after all steps, and take a screenshot on step failure
//     if (result.status === Status.FAILED) {
//       const buffer = await this.page.screenshot();
//       await this.page.screenshot({ path: 'screenshot1.png' });
//       this.attach(buffer.toString('base64'), 'base64:image/png');
//       console.log("Screenshot logged")

//     }
//   });

// After(async function () {
//   if (this.page) await this.page.close();
//   if (this.context) await this.context.close();
//   if (this.browser) await this.browser.close();
// });












// // Before(async function () {
// //   const browserType =
// //     config.browser === 'firefox' ? firefox :
// //     config.browser === 'webkit' ? webkit :
// //     chromium;

// //   this.browser = await browserType.launch({ headless: false });
// //   this.context = await this.browser.newContext();
// //   this.page = await this.context.newPage();

// //   this.poManager = new POManager(this.page);
// // });
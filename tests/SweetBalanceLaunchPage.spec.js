const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');

//const {LaunchPage} = require('../pageobjects/LaunchPage'); // we are importing here 

test('SweetBalance Application E2E Automation Test', async({page})=>{

const poManager = new POManager(page);
//const launchPage = new LaunchPage(page); // on creation of this object - all locators gets initialized 
const launchPage = poManager.getLaunchPage();

await launchPage.launchUrl();
await expect(page).toHaveURL(/FirstPage/);
await launchPage.validateAppName();
await launchPage.validatePolicyDetText();
await launchPage.validateSubText();
await launchPage.validateStartTodayBtn();
await launchPage.validateSectionHeading();
await launchPage.validateSectionSubText();

await launchPage.validateCardTitleone();
await launchPage.validateCardTitletwo();
await launchPage.validateCardTitlethree();
}
);

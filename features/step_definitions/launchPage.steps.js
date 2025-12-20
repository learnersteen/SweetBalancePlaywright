// features/step_definitions/launchPage.steps.js
const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const config = require('../../config/config.json'); // adjust path if needed
const logger = require('../../utils/logger.js');


setDefaultTimeout(30000);

//App Name Validation
Given('User launches the browser', async function () {
  // Browser already launched in hooks
  expect(this.page).toBeDefined();
});

When('User enters the SweetBalance {string}', async function (key) {
  const launchPage = this.poManager.getLaunchPage();

  if (key === 'url') {
    await launchPage.launchUrl(config.baseUrl);
  }
});

Then('User should see app name on the top left', async function () {
  const launchPage = this.poManager.getLaunchPage();
  const appNameText = await launchPage.validateAppName();
 // console.log('Validating app name:', appNameText); 
logger.info(`Validating app name: ${appNameText}`);

});

//homepage text and headings Validations

Then('User should see text {string}', async function (elementValue) {
  const launchPage = this.poManager.getLaunchPage(); 
  logger.info(`Validating text: ${elementValue}`);
  await launchPage.validatePolicyDetText(elementValue);
});

Then('User should see heading {string}', async function (headingText) {
    const launchPage = this.poManager.getLaunchPage(); 
    logger.info(`Validating heading: ${headingText}`);

    await launchPage.validateHeadingText(headingText);
});

Then('User should see section {string}', async function (sectionText) {
    const launchPage = this.poManager.getLaunchPage(); // get your page object
    await launchPage.validateSection(sectionText);
    logger.info(`Validating section: ${sectionText}`);

});

//Start Today Button Validation
Then('User should see a {string} input button', async function (buttonText) {
    const launchPage = this.poManager.getLaunchPage();
    await launchPage.validateStartTodayBtn(buttonText);
    logger.info(`Validating button text: ${buttonText}`);


});

//Feature Card title and descriptions Validations

Then('User should see a card with title {string}',async function (cardTitle) {
     const launchPage = this.poManager.getLaunchPage();
     await launchPage.validateCardTitle(cardTitle);
     logger.info(`Validating card title: ${cardTitle}`);

         });

            Then('User should see the text {string} in {string} card',async function (expectedText, cardTitle) {
           const launchPage = this.poManager.getLaunchPage();
           await launchPage.validateFeatureCardDesc(cardTitle, expectedText);
           logger.info(`Validating card "${cardTitle}" with text "${expectedText}"`);
         });
//Feature card icon validations
Then('User should see {string} icon in {string} card', async function (iconName, cardName) {
    const launchPage = this.poManager.getLaunchPage(); // get your page object
    await launchPage.validateIcon(cardName, iconName);
    logger.info(`Validating icon "${iconName}" in card "${cardName}"`);
});

//testimonial user name validation
Then('User should see a testimonial from user {string}', async function (userName) {
    const launchPage = this.poManager.getLaunchPage();
    await launchPage.validateUserTestimonial(userName);
    logger.info(`Validating testimonial "${userName}"`);
});

//validate 5 yellow stars
Then('User should see {int} yellow stars above {string} text',
  async function (starCount, sectionText) {
    const launchPage = this.poManager.getLaunchPage();
    await launchPage.validateStarsAboveSection(sectionText, starCount);
    logger.info(`Validating ${starCount} yellow stars above text: "${sectionText}"`);
  }
);

//validate user testimonial stars
Then('User should see {int} stars under {string}', async function (expectedStars, userName) {
    const launchPage = this.poManager.getLaunchPage();
    await launchPage.validateUserTestimonialStars(userName, expectedStars);    
    logger.info(`Validation completed for user "${userName}"`);
    logger.info(`Validating that user "${userName}" has ${expectedStars} stars`);    
});


//Click Start Today Button
   When('User click the {string} button',async function (buttonText) {
      const launchPage = this.poManager.getLaunchPage();
  await launchPage.validateStartTodayBtn(buttonText);
  logger.info(`Clicked "${buttonText}" button`);
});

 Then('User should be redirected to the Login page',async function () {
        const launchPage = this.poManager.getLaunchPage();
        await launchPage.validateWelcomBackPage();
        logger.info('Welcome Back page validated');

         });

         //Login button display and enabled

         
         Then('User  should see a link labeled {string}',async function (linkText) {
           const launchPage = this.poManager.getLaunchPage();
  await launchPage.validateLoginButton(linkText); // checks visible & enabled
  logger.info(`Login link "${linkText}" is visible and enabled`);
         });

             When('User click on the {string} link',async function (string) {
           const launchPage = this.poManager.getLaunchPage();
           await launchPage.clickLoginButton();
           logger.info('Clicked Login button');
         });


         //click on Check Your Risk
          When('User click on {string} button',async function (string) {
          const launchPage = this.poManager.getLaunchPage();
  await launchPage.clickCheckYourRiskButton();
    logger.info('Clicked Check Your Risk Button');

         });


            Then('User should be redirected to the assessment modal dialog',async function () {
           const launchPage = this.poManager.getLaunchPage();
  await launchPage.validateAssessmentModal();
  logger.info('Diabetes Risk Analyzer dialog Box displayed');
         });

 //Non-Functional Testing - Home Page
    Then('Page should be fully loaded within {int} seconds', async function (maxTimeSec) {
    const launchPage = this.poManager.getLaunchPage();
    await launchPage.validatePageLoadTime(config.baseUrl, maxTimeSec);
    logger.info(`Page loaded within ${maxTimeSec} seconds`);
});





















































// Then('User should see {string} {string}', async function (elementType, elementValue) {
//     await this.launchPage.validateElement(elementType, elementValue);
// });



// Then('User should see {string} ', async function (elementValue) {
//     await this.launchPage.validateElement(elementValue);
// });


// Then('User should see {string} {string}', async function (elementValue) {
//     await this.launchPage.validateElement(elementValue);
// });

// Then('User should see text {string}', async function (elementValue) {
//     const launchPage = this.poManager.getLaunchPage(); // get instance from POManager
//     await launchPage.validatePolicyDetText(elementValue); // use local variable
// });




// Then(/^User should see (text|heading|input button) "([^"]*)"$/, async function (elementType, elementValue) {
//     const launchPage = this.poManager.getLaunchPage();

//     switch (elementType.toLowerCase()) {
//         case 'text':
//             await launchPage.validatePolicyDetText(elementValue);
//             break;
//         case 'heading':
//             await launchPage.validatehomepageHeading(elementValue);
//             break;
//         case 'input button':
//             await launchPage.validateStartTodayBtn(elementValue);
//             break;
//         default:
//             throw new Error(`Unsupported element type: ${elementType}`);
//     }
// });


// Then('User should see {string} {string}', async function (elementType, elementValue) {
//     const launchPage = this.poManager.getLaunchPage();

//     switch (elementType.toLowerCase()) {
//         case 'text':
//             await launchPage.validatePolicyDetText(elementValue);
//             break;
//         case 'heading':
//             await launchPage.validatehomepageHeading(elementValue);
//             break;
//         case 'input button':
//             await launchPage.validateStartTodayBtn(elementValue);
//             break;
//         default:
//             throw new Error(`Unsupported element type: ${elementType}`);
//     }
// });


// Then('User should see text {string}', async function (string) {
//     const launchPage = this.poManager.getLaunchPage();
//     await launchPage.validatePolicyDetText(string);
//     await launchPage.validatehomepageHeading(string);
//     await launchPage.validateStartTodayBtn();

// });


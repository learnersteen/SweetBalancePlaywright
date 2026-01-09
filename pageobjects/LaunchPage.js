const { expect } = require('@playwright/test');
const config = require('../config/config.json');

class LaunchPage {
    constructor(page) {
        this.page = page;
       
        this.subText = page.getByText('Effortless health management');
        this.sectionSubText = page.getByText('Everything you need to take control of your health journey');
  
    }

    // async launchUrl(url = config.baseUrl) {
    //     for (let attempt = 0; attempt < 3; attempt++) {
    //         try {
    //             await this.page.goto(url, { waitUntil: 'load', timeout: 120000 });
    //             break;
    //         } catch (err) {
    //             console.warn(`Navigation attempt ${attempt + 1} failed: ${err.message}`);
    //             if (attempt === 2) throw err;
    //         }
    //     }
    // }

    async launchUrl(url = config.baseUrl) {
  // Navigate only if not already on the page
  if (this.page.url() !== url) {
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded', // MUCH safer
      timeout: 60000
    });
  }

  // Ensure critical element is visible (app ready)
  await expect(
    this.page.getByText('SweetBalance', { exact: true })
  ).toBeVisible({ timeout: 10000 });
}
    async validateAppName() {
        const appName  = this.page.getByText('SweetBalance', { exact: true });
        await expect(appName).toBeVisible();         // keep the visibility check
        return await appName.textContent();                             
    }


    async validatePolicyDetText(elementValue) {
        // More robust: locate element purely by text
        const locator = this.page.locator(`text="${elementValue}"`);
        await expect(locator).toBeVisible({ timeout: 10000 });
    }

    async validateHeadingText(expectedText) {
        const locator = this.page.locator('h1.font-bold.leading-tight', { hasText: expectedText });
        await expect(locator).toBeVisible({ timeout: 10000 });
    }

    async validateSection(sectionText) {
    
    const sectionLocator = this.page.locator('section h2', { hasText: sectionText });
    await expect(sectionLocator).toHaveText(sectionText);
    }
    

    async validateStartTodayBtn(buttonText) {
    const startTodayBtn = this.page.locator(`button:has-text("${buttonText}")`);
    await expect(startTodayBtn).toBeVisible({ timeout: 5000 });
    await startTodayBtn.click();
}

    async validateCardTitle(cardTitle) {
    const cardTitleLocator = this.page.getByRole('heading', { name: cardTitle });
    await expect(cardTitleLocator).toBeVisible();
}


 async validateFeatureCardDesc(cardTitle, expectedText) {
  // Locate the card using its heading
  const card = this.page.locator('div').filter({ has: this.page.getByRole('heading', { name: cardTitle })
    });
  // Validate text inside that card
  const textLocator = card.locator(`text=${expectedText}`);
  await expect(textLocator).toBeVisible();
}

//Feature card icon validations
async validateIcon(cardName, iconName) {
    const card = this.page.locator(`div.rounded-lg.border.bg-card:has-text("${cardName}")`).first();
    await expect(card).toBeVisible();

    const iconMap = {
        heart: 'lucide-heart',
        activity: 'lucide-square-activity',
        clock: 'lucide-clock'
    };

    const iconClass = iconMap[iconName.toLowerCase()];
    const icon = card.locator(`svg.${iconClass}`);
    await expect(icon).toBeVisible();
   }

   //name testimonial validations

 async validateUserTestimonial(userName) {
    const testimonialCard = this.page.locator('div.rounded-lg.border').filter({ hasText: userName });
    await expect(testimonialCard).toBeVisible({ timeout: 5000 });
    }

    async validateUserTestimonialStars(userName, expectedStars) {
    // Reuse the testimonial card locator and Locate all star SVGs inside this card
    const testimonialCard = this.page.locator('div.rounded-lg.border').filter({ hasText: userName });
    const starsLocator = testimonialCard.locator('svg.lucide-star');

    // Count the stars
    const starCount = await starsLocator.count();
    // console.log(`Found ${starCount} stars for ${userName}`);

    // Verify the number of stars matches expected
    if (starCount !== expectedStars) {
        throw new Error(`Expected ${expectedStars} stars for ${userName} but found ${starCount}`);
    }
   // console.log(`Star count validated for ${userName}`);
}


//validate 5 yellow stars
async validateStarsAboveSection(sectionText, expectedCount) {
    const section = this.page.getByText(sectionText, { exact: true });
    const stars = section.locator('xpath=preceding::div[1]').locator('svg.lucide-star.fill-yellow-400');
    await expect(stars).toHaveCount(expectedCount);
    }

    //Validate login button visibility and enabled 
    async validateLoginButton() {
  const loginButton = this.page.locator('button', { hasText: 'Login' });
  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();
}

//validate login button click
async clickLoginButton() {
  await this.validateLoginButton();
  const loginButton = this.page.locator('button', { hasText: 'Login' });
  await loginButton.click();
}


        async validateWelcomBackPage(){
    const welcomeBackHeading = this.page.locator('h1', { hasText: 'Welcome back'})
    await expect(welcomeBackHeading).toBeVisible({ timeout: 5000 });
        
 } 

 async clickCheckYourRiskButton() {
  const button = this.page.locator('button', { hasText: 'Check Your Risk' });
  await expect(button).toBeVisible();
  await expect(button).toBeEnabled();
  await button.click();
}


async validateAssessmentModal() {
  // Locate the modal
  const modal = this.page.locator('div[role="dialog"]');
  await expect(modal).toBeVisible({ timeout: 5000 });

  // Validate the heading inside the modal
  const modalHeading = modal.locator('h2', { hasText: 'Diabetes Risk Analyzer' });
  await expect(modalHeading).toBeVisible({ timeout: 5000 });
}


 ////////////////////////////////Non-Functional Validations ////////////////////////

// async validatePageLoadTime(url, maxTimeSec) {
//     if (!url) throw new Error("URL must be provided");
//     // maxTimeSec comes from feature file, no need to hardcode
//     const startTime = Date.now();
//     await this.page.goto(url, { waitUntil: 'load' });
//     const loadTimeMs = Date.now() - startTime;

//     console.log(`Page load time for ${url}: ${loadTimeMs} ms`);

//     if (loadTimeMs > maxTimeSec * 1000) {
//         throw new Error(`Page load exceeded ${maxTimeSec} seconds for URL: ${url}`);
//     }
// }

//updated dec-15 
async validatePageLoadTime(maxTimeSec) {
  const startTime = Date.now();

  // Wait for page to be fully ready instead of navigating again
  await this.page.waitForLoadState('load');

  const loadTimeMs = Date.now() - startTime;
  console.log(`Page load time: ${loadTimeMs} ms`);

  if (loadTimeMs > maxTimeSec * 1000) {
    throw new Error(`Page load exceeded ${maxTimeSec} seconds`);
  }
}



    async validatehomepageHeading() {
        await expect(this.headingText).toBeVisible();
    }


    async validateSubText() {
        await expect(this.subText).toBeVisible();
    }


    async validateSectionSubText() {
        await expect(this.sectionSubText).toBeVisible();
    }




}
module.exports = { LaunchPage }; // export it to make available every where 


   
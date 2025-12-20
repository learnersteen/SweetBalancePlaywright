const { expect } = require('@playwright/test');
class LaunchPage1 {

    constructor(page) {

        this.page = page;
        this.appName = page.getByText('SweetBalance', {exact: true});
    }

    async launchUrl() {

        await this.page.goto("https://sweet-balance-test-env-3-numpyninjadiabe.replit.app/FirstPage");

    }

    async validateAppName(){

        await this.appName.waitFor();
        await expect(this.appName).toBeVisible();
    }
}
module.exports = { LaunchPage1 };
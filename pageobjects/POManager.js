const { LaunchPage } = require('./LaunchPage');
class POManager {

    constructor(page) {

        this.page = page;
        this.launchPage = new LaunchPage(this.page);
    }

    getLaunchPage()
    {
        return this.launchPage
    }

   
}
module.exports = {POManager};


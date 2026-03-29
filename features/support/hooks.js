const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber");
const { chromium } = require('playwright');
const { PageManager } = require('../../pageObjects/PageManager');

Before(async function () {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();

    this.pageManager = new PageManager(this.page);
})

BeforeStep(function () {

})

AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {
        await this.page.screenshot({path: "screenshot1.png"});
    }
})

After(function () {
    console.log("After Scenario");
})

const {expect} = require('@playwright/test');

class GridLoginPage {
    constructor(page) {
        this.page = page;
        this.orgId = page.locator("#login_organization_id");
        this.emailId = page.locator("[id='login_username']");
        this.password = page.locator("[type*='password']");
        this.loginButton = page.locator("[type*='submit']");
    }

    async goto() {
        await this.page.goto("https://builder.workongrid.com/");
    }

    async login(orgId, emailId, password) {
        await this.orgId.fill(orgId);
        await this.emailId.fill(emailId);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    async verifyErrorMessage(errorMessage){
        console.log(await this.page.getByText(errorMessage).textContent());
            await expect(this.page.getByText(errorMessage)).toBeVisible();
    }
}

module.exports = {GridLoginPage};
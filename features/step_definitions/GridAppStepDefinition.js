const { Given, When, Then  } = require('@cucumber/cucumber')

Given('Login to Grid Application using orgId {string}, emailId {string} and password {string}', { timeout: 100 * 1000 }, async function (orgId, emailId, password) {

          this.gridLoginPage = await this.pageManager.getGridLoginPage();
          await this.gridLoginPage.goto();
          await this.gridLoginPage.login(orgId, emailId, password);
          
         });

         Then('Verify error message {string} is displayed.', async function (errorMessage) {

            await this.gridLoginPage.verifyErrorMessage(errorMessage);
         });
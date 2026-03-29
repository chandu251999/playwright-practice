class LoginPage {

    constructor(page) {
        this.page = page;
        this.emailId = page.getByPlaceholder('email@example.com');
        this.password = page.getByPlaceholder('enter your passsword');
        this.loginBtn = page.getByRole('button', { name: "Login" });
    }

    async goto(){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(emailId, passsword) {
        await this.emailId.fill(emailId);
        await this.password.fill(passsword);
        await this.loginBtn.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage};
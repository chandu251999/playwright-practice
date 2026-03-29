class PlaceOrderPage {
    constructor(page) {
        this.page = page;
        this.cartList = page.locator('div li');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });

        this.paymentPage = page.locator('div.payment');
        this.selectCountryInput = page.getByPlaceholder('Select Country');
        this.placeOrderButton = page.getByText('Place Order ');
        this.thankYouPage = page.locator('.hero-primary');
    }

    async checkout() {
        await this.cartList.first().waitFor();
        await this.checkoutButton.click();
        await this.paymentPage.waitFor();
    }

    async placeOrder(searchCountry, selectCountry) {
        await this.selectCountryInput.pressSequentially(searchCountry, { delay: 150 });
        await this.page.getByRole('button', { name: selectCountry }).last().click();
        await this.placeOrderButton.click();

        await this.thankYouPage.waitFor();
    }
}

module.exports = {PlaceOrderPage};
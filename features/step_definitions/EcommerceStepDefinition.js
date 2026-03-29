const { Given, When, Then  } = require('@cucumber/cucumber')

Given('Login to application using username {string} and password {string}', { timeout: 100 * 1000 }, async function (emailId, password) {
    
    const loginPage = this.pageManager.getLoginPage();

    await loginPage.goto();
    await loginPage.validLogin(emailId, password);
});

When('Search the productname {string} and add to cart', async function (productName) {
    this.dashboardPage = this.pageManager.getDashboardPage();
    await this.dashboardPage.searchProductAddToCart(productName);
});

When('Navigate to cart', async function () {
    await this.dashboardPage.navigateToCart();
});

When('Navigate to checkout', async function () {
    this.placeOrderPage = this.pageManager.getPlaceOrderPage();
    await this.placeOrderPage.checkout();
});

When('Place order by searching {string} and selecting country {string}', async function (searchCountry, selectCountry) {
    await this.placeOrderPage.placeOrder(searchCountry, selectCountry);
});

When('Fetch orderId from Thank you order', async function () {
    this.thankYouOrderPage = this.pageManager.getThankYouOrderPage();
    this.orderId = await this.thankYouOrderPage.getOrderId();
});

When('Navigate to Orders Page and View specific orderID', async function () {
    await this.thankYouOrderPage.navigateToOrders();
    this.ordersPage = this.pageManager.getOrdersPage();
    this.ordersPage.viewSpecificOrder(this.orderId);
});

Then('Validate orderID in Order Summary Page', function () {
    this.ordersSummaryPage = this.pageManager.getOrderSummaryPage();
    this.ordersSummaryPage.validateOrderID(this.orderId);
});
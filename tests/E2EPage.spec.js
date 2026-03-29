const {test} = require("@playwright/test");
const { PageManager } = require("../pageObjects/PageManager");
const dataSet = JSON.parse(JSON.stringify(require("../testData/placeOrderTestData.json"))); //JSON->string-> js obj
const {customtest} = require('../Utils/test-base');

//Drive Data set from json file
for(const data of dataSet){
test(`E2E automation for ${data.productName}`, async ({page})=>{

    const pageManager = new PageManager(page);

    const loginPage = pageManager.getLoginPage();
    await loginPage.goto();
    await loginPage.validLogin(data.emailId,data.passsword);

    const dashboardPage = pageManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(data.productName);
    await dashboardPage.navigateToCart();

    const placeOrderPage = pageManager.getPlaceOrderPage();
    await placeOrderPage.checkout();
    await placeOrderPage.placeOrder(data.searchCountry,data.selectCountry);

    const thankYouOrderPage = pageManager.getThankYouOrderPage();
    const orderId = await thankYouOrderPage.getOrderId();
    await thankYouOrderPage.navigateToOrders();

    const ordersPage = pageManager.getOrdersPage();
    ordersPage.viewSpecificOrder(orderId);

    const ordersSummaryPage = pageManager.getOrderSummaryPage();
    ordersSummaryPage.validateOrderID(orderId);
});
}

//Drive Dataset from custom fixture
customtest(`E2E automation using Fixture`, async ({page,testDataForOrder})=>{

    const pageManager = new PageManager(page);

    const loginPage = pageManager.getLoginPage();
    await loginPage.goto();
    await loginPage.validLogin(testDataForOrder.emailId,testDataForOrder.passsword);

    const dashboardPage = pageManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    const placeOrderPage = pageManager.getPlaceOrderPage();
    await placeOrderPage.checkout();
    await placeOrderPage.placeOrder(testDataForOrder.searchCountry,testDataForOrder.selectCountry);

    const thankYouOrderPage = pageManager.getThankYouOrderPage();
    const orderId = await thankYouOrderPage.getOrderId();
    await thankYouOrderPage.navigateToOrders();

    const ordersPage = pageManager.getOrdersPage();
    ordersPage.viewSpecificOrder(orderId);

    const ordersSummaryPage = pageManager.getOrderSummaryPage();
    ordersSummaryPage.validateOrderID(orderId);
});
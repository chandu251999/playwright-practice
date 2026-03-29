const { DashboardPage } = require("./DashboardPage");
const { GridLoginPage } = require("./GridLoginPage");
const { LoginPage } = require("./LoginPage");
const { OrdersPage } = require("./OrdersPage");
const { OrderSummaryPage } = require("./OrderSummaryPage");
const { PlaceOrderPage } = require("./PlaceOrderPage");
const { ThankYouOrderPage } = require("./ThankYouOrderPage");

class PageManager{
    constructor(page){

         this.loginPage = new LoginPage(page);
         this.dashboardPage = new DashboardPage(page);
         this.placeOrderPage = new PlaceOrderPage(page);
         this.thankYouOrderPage = new ThankYouOrderPage(page);
         this.ordersPage = new OrdersPage(page);
         this.orderSummaryPage = new OrderSummaryPage(page);
         this.gridLoginPage = new GridLoginPage(page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getPlaceOrderPage(){
        return this.placeOrderPage;
    }

    getThankYouOrderPage(){
        return this.thankYouOrderPage;
    }

    getOrdersPage(){
        return this.ordersPage;
    }

    getOrderSummaryPage(){
        return this.orderSummaryPage;
    }

    getGridLoginPage(){
        return this.gridLoginPage;
    }
}

module.exports = {PageManager};


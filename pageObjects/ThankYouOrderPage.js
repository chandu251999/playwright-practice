class ThankYouOrderPage {
    constructor(page) {
        this.orderId = page.locator('label.ng-star-inserted');
        this.ordersButton = page.locator('button[routerlink*=orders]');
    }

    async getOrderId() {

        const orderIdText = await this.orderId.textContent();
        const orderNumber = orderIdText.split('|')[1].trim();
        console.log("OrderID : ", orderNumber);
        return orderNumber;
    }

    async navigateToOrders(){
        await this.ordersButton.click();
    }
}

module.exports = {ThankYouOrderPage};
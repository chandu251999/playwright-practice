const {expect} = require("@playwright/test");

class OrderSummaryPage {
    constructor(page) {
        this.orderIdInOrderSummary = page.locator('div.col-text');
    }

    async validateOrderID(orderId) {
        const actualOrderIdInOrderSummary = await this.orderIdInOrderSummary.textContent();
        expect(orderId.includes(actualOrderIdInOrderSummary)).toBeTruthy();
    }
}

module.exports = { OrderSummaryPage };
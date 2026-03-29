class OrdersPage {
    constructor(page) {
        this.orderIds = page.locator('tbody tr');
        this.orderSummaryPage = page.locator('div.email-wrapper');
    }

    async viewSpecificOrder(orderId) {
        await this.orderIds.filter({ hasText: orderId }).getByRole('button', { name: "View" }).click();
        await this.orderSummaryPage.waitFor();
    }

}

module.exports = { OrdersPage };
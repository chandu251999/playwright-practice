class DashboardPage {

    constructor(page) {
        this.productCard = page.locator('.card-body');
        this.itemsTitle = page.locator('.card-body b');
        this.cartButton = page.getByRole('listitem').getByRole('button', { name: "Cart" });
    }

    async searchProductAddToCart(productName) {

        await this.itemsTitle.first().waitFor();
        await this.productCard.filter({ hasText: productName }).getByRole("button", { name: " Add To Cart" }).click();
    }

    async navigateToCart() {
        await this.cartButton.click();
    }
}

module.exports = {DashboardPage};
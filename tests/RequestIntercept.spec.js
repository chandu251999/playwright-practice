const {test, expect} = require("@playwright/test");

test("Request Intercept", async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    const emailId = page.getByPlaceholder('email@example.com');
    const password = page.getByPlaceholder('enter your passsword');
    const loginBtn = page.getByRole('button', { name: "Login" });
    const ordersButton = page.locator('button[routerlink*=orders]');
    const itemsTitle = page.locator('.card-body b');

    await emailId.fill('prakash.chandana3@gmail.com');
    await password.fill('GilliNata@123');
    await loginBtn.click();

    await ordersButton.click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue(
            {
                url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"
            }
        )); // Continue is used to intercept request

await page.locator("button:has-text('View')").first().click();
await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");


});
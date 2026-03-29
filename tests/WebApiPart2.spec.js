const {test, expect} = require("@playwright/test");
const path = require("node:path");

let webContext;

test.beforeAll(async({browser})=>{

    const browserContext = await browser.newContext();
    const page = await browserContext.newPage(); 

    const emailId = page.getByPlaceholder('email@example.com');
    const password = page.getByPlaceholder('enter your passsword');
    const loginBtn = page.getByRole('button',{name:"Login"});

    await page.goto('https://rahulshettyacademy.com/client');
    await emailId.fill('prakash.chandana3@gmail.com');
    await password.fill('GilliNata@123');
    await loginBtn.click();
    await page.waitForLoadState('networkidle');
    await browserContext.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState: 'state.json'});

});

test("E2E automation", async ()=>{

    const page = await webContext.newPage();
    await page.goto('https://rahulshettyacademy.com/client/');

    const productCard = page.locator('.card-body');
    const itemsTitle = page.locator('.card-body b');
    const cartButton = page.getByRole('listitem').getByRole('button',{name: "Cart"});

    const cartList = page.locator('div li');
    const itemNameInCart = page.getByText("ZARA COAT 3");
    const checkoutButton = page.getByRole('button',{name:'Checkout'});

    const paymentPage = page.locator('div.payment');
    const selectCountryInput = page.getByPlaceholder('Select Country');
    const placeOrderButton = page.getByText('Place Order ');

    const thankYouPage = page.locator('.hero-primary');
    const orderId = page.locator('label.ng-star-inserted');

    const ordersButton = page.locator('button[routerlink*=orders]');
    const orderIds = page.locator('tbody tr');

    const orderSummaryPage = page.locator('div.email-wrapper');
    const orderIdInOrderSummary = page.locator('div.col-text');

    await itemsTitle.first().waitFor();
    await productCard.filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"}).click();
    await cartButton.click();

    await cartList.first().waitFor();
    const bool = await itemNameInCart.isVisible();
    await expect(bool).toBeTruthy();
    await checkoutButton.click();

    await paymentPage.waitFor();
    await selectCountryInput.pressSequentially("ind",{delay: 150});
    await page.getByRole('button',{name:"India"}).last().click();
    await placeOrderButton.click();

    await thankYouPage.waitFor();
    await expect(thankYouPage).toHaveText(" Thankyou for the order. ");
    const orderIdText = await orderId.textContent();
    const orderIdNumber = orderIdText.split('|')[1].trim();
    console.log("OrderID : ", orderIdNumber);

    await ordersButton.click();
    // await ordersTable.waitFor();
    
    await orderIds.filter({hasText:orderIdNumber}).getByRole('button',{name:"View"}).click();

    await orderSummaryPage.waitFor();
    const actualOrderIdInOrderSummary = await orderIdInOrderSummary.textContent();
    expect(orderIdNumber.includes(actualOrderIdInOrderSummary)).toBeTruthy();
});
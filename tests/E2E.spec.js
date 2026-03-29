const {test, expect} = require("@playwright/test");

test("E2E automation", async ({page})=>{
    page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    const emailId = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const loginBtn = page.locator('#login');

    const productCard = page.locator('.card-body');
    const itemsTitle = page.locator('.card-body b');
    const cartButton = page.locator('[routerlink*=cart]');

    const cartList = page.locator('div li');
    const itemNameInCart = page.locator("h3:has-text('ZARA COAT 3')");
    const checkoutButton = page.locator("button:has-text('Checkout')");

    const paymentPage = page.locator('div.payment');
    const cvvCodeInput = page.locator('div.field div:has-text("CVV Code ")+input');
    const nameOfCard = page.locator('div.field div:has-text("Name on Card ")+input');
    const applyCoupon = page.locator('div.field div:has-text("Apply Coupon ")+input');
    const applyCouponButton = page.locator('button:has-text("Apply Coupon")');
    const couponAppliedGreenMessage = page.locator('p:has-text("* Coupon Applied")');
    const selectCountryInput = page.locator('div input[placeholder*="Country"]');
    const selectCountryDropdown = page.locator('section.ta-results');
    const countryOption = page.locator('section.ta-results button');
    const placeOrderButton = page.locator('a:has-text("Place Order ")');

    const thankYouPage = page.locator('.hero-primary');
    const orderId = page.locator('label.ng-star-inserted');

    const ordersButton = page.locator('button[routerlink*=orders]');
    const ordersTable = page.locator('table.table');
    const orderIds = page.locator('tbody tr th');
    const viewButton = page.locator('tbody tr td button:has-text("View")');

    const orderSummaryPage = page.locator('div.email-wrapper');
    const orderIdInOrderSummary = page.locator('div.col-text');

    const productName = "ZARA COAT 3";

    await emailId.fill('prakash.chandana3@gmail.com');
    await password.fill('GilliNata@123');
    await loginBtn.click();

    await page.waitForLoadState('networkidle');
    await itemsTitle.first().waitFor();
    const allTitles = await itemsTitle.allTextContents();
    console.log(allTitles);

    const count = await productCard.count();
    console.log(count);

    for(let i=0; i<count; ++i){
        if(await productCard.nth(i).locator('b').textContent() === productName){
            await productCard.nth(i).locator('text = Add To Cart').click();
            break;
        }
    }

    await cartButton.click();
    await cartList.first().waitFor();
    const bool = await itemNameInCart.isVisible();
    await expect(bool).toBeTruthy();
    await checkoutButton.click();

    await paymentPage.waitFor();
    await cvvCodeInput.fill("123");
    await nameOfCard.fill("Chandana");
    await applyCoupon.fill("rahulshettyacademy");
    await applyCouponButton.click();
    await couponAppliedGreenMessage.waitFor();
    const coupleAppliedVisible = await couponAppliedGreenMessage.isVisible();
    expect(coupleAppliedVisible).toBeTruthy();

    await selectCountryInput.pressSequentially("ind",{delay: 150});
    await selectCountryDropdown.waitFor();

    const countryOptionCount = await countryOption.count();

    for(let i=0; i<countryOptionCount;i++){
        const text = await countryOption.nth(i).textContent();
        if(text === " India"){
            await countryOption.nth(i).click();
            break;
        }
    }

    await placeOrderButton.click();

    await thankYouPage.waitFor();
    await expect(thankYouPage).toHaveText(" Thankyou for the order. ");
    const orderIdText = await orderId.textContent();
    const orderIdNumber = orderIdText.split('|')[1].trim();
    console.log("OrderID : ", orderIdNumber);

    await ordersButton.click();
    await ordersTable.waitFor();
    const orderIdCount = await orderIds.count();
    console.log("Orders Count:",orderIdCount);

    for(let i=0; i<orderIdCount; i++){
        const orderIdInOrders = await orderIds.nth(i).textContent();
        console.log("Order Id:",orderIdInOrders);
        if(orderIdInOrders === orderIdNumber){
            await viewButton.nth(i).click();
            break;
        }
    }

    await orderSummaryPage.waitFor();
    const actualOrderIdInOrderSummary = await orderIdInOrderSummary.textContent();
    expect(orderIdNumber.includes(actualOrderIdInOrderSummary)).toBeTruthy();
});
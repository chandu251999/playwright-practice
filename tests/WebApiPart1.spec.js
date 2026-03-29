const {test, expect, request} = require("@playwright/test");
const { ApiUtils } = require("../Utils/ApiUtils");
const loginPayload = {userEmail: "prakash.chandana3@gmail.com", userPassword: "GilliNata@123"}
const createOrderPayload ={orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
let response;

test.beforeAll(async ()=>{

   const apiContext = await request.newContext();
   const apiUtils = new ApiUtils(apiContext,loginPayload);
   response = await apiUtils.creatOrder(createOrderPayload);

});

test("@API E2E automation", async ({page})=>{

    page.addInitScript(value =>{
        window.localStorage.setItem('token',value);
    },response.token);
    await page.goto('https://rahulshettyacademy.com/client/');

    const ordersButton = page.locator('button[routerlink*=orders]');
    const orderIds = page.locator('tbody tr');

    const orderSummaryPage = page.locator('div.email-wrapper');
    const orderIdInOrderSummary = page.locator('div.col-text');

    await ordersButton.click();
    
    await orderIds.filter({hasText:response.orderId}).getByRole('button',{name:"View"}).click();

    await orderSummaryPage.waitFor();
    const actualOrderIdInOrderSummary = await orderIdInOrderSummary.textContent();
    expect(response.orderId.includes(actualOrderIdInOrderSummary)).toBeTruthy();
});
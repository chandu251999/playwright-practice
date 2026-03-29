const {test, expect, request} = require("@playwright/test");
const { ApiUtils } = require("../Utils/ApiUtils");
const loginPayload = {userEmail: "prakash.chandana3@gmail.com", userPassword: "GilliNata@123"}
const createOrderPayload ={orders:[{country:"India",productOrderedId:"6960eac0c941646b7a8b3e68"}]}
const fakePayLoadOrders = { data: [], message: "No Orders" };
let response;

test.beforeAll(async ()=>{

   const apiContext = await request.newContext();
   const apiUtils = new ApiUtils(apiContext,loginPayload);
   response = await apiUtils.creatOrder(createOrderPayload);

});

test("Response Intercept", async ({page})=>{

    page.addInitScript(value =>{
        window.localStorage.setItem('token',value);
    },response.token);
    await page.goto('https://rahulshettyacademy.com/client/');

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrders);
            route.fulfill({
                response,
                body
            }) //API response -> Browser
        }
    )

    //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end

    const ordersButton = page.locator('button[routerlink*=orders]');

    await ordersButton.click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*") // if response is slightly delayed in getting back then this call is made
    console.log(await page.locator(".mt-4").textContent());
});
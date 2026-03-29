class ApiUtils{

    constructor(apiContext,loginPayload){
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken(){
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data: this.loginPayload});
        const loginResponseJson = await loginResponse.json();
        const token = loginResponseJson.token;
        console.log("Token: ", token);
        return token;
    }

    async creatOrder(createOrderPayload){

        let response ={};
        response.token = await this.getToken();
        const createOrderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
            {
                data: createOrderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                },
            });
        const createOrderResponseJson = await createOrderResponse.json();
        const orderId = createOrderResponseJson.orders[0];
        response.orderId = orderId;
        return response;
    }
}

module.exports = {ApiUtils};
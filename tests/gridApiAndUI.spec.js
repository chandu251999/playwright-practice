const {test, expect, request} = require("@playwright/test");
const loginPlayoad = {email:"chandana@workongrid.com",organization_id:"homepage",password:"iNqh5UDevV8DchuQkHYrAFw05vi31qdXwaaqH3cWZcgtgxw8Ev9ytwc1AvJpsk4D9iMvDaI7dk6n1m4XiyHXuqtkBzzjcmx1bfA2RrQHoXJBTjyoLnMRbQAG/UI0dVbTwOCuqManIqOhWzupFegkTZo8stvKUE9i3CXuvePsgo9SHl0+u12reGloFugrRXaL5/BJtoI3ENacMTLkjjoGFSKFlrvRh6V1juL9lC1xQFo+dM4YDHhlZKs0NKgu8WYqHd3COIFbM9ZN8vuHoA/psBBoo5ULnCcTcz7gFAMs0ZFD4zcnl5mR0FLuR+l7vXZLJN02rTJrZ77LZzU1DbXbeA==",source:"web"}
let accessToken;

test.beforeAll(async()=>{

    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://app-dev.workongrid.com/identity/credentials/login',{
        data:loginPlayoad,
        headers: {
            'Content-Type':'application/json'
        }
    });

    const loginResponseJson = await loginResponse.json();
    console.log(loginResponseJson);
    accessToken = loginResponseJson.accessToken;

});

test("Create Workspace", async({page})=>{
    page.addInitScript(value =>{
        window.localStorage.setItem('token',value);
    },accessToken);
    await page.goto('https://builder.workongrid.com/');
})
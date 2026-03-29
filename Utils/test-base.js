const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            emailId: "prakash.chandana3@gmail.com",
            passsword: "GilliNata@123",
            productName: "ZARA COAT 3",
            searchCountry: "ind",
            selectCountry: "India"
        }
    }
);
const {test, expect} = require("@playwright/test");

test("Browser Context", async ({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.route("**/*.svg", route => route.abort());

    page.on('request', request => console.log(request.url()));
    page.on('response', response => console.log(response.url(),response.status()));

    await page.goto("https://app-dev.workongrid.com/");

    console.log(await page.title());
    expect(page).toHaveTitle("Login | Grid Dev");
});
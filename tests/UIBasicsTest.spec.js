//below line is to import the test function
const {test, expect} = require("@playwright/test");

//browser and page are fixtures which are global variable
//all steps inside the test is runned asynchronously so in each step we need to add await and before function async
test("@Web Browser Context", async ({browser})=>{

    //browser.newContext() in this we can send cookies and plugins, if we don't send anything then by default it opens without any cookies and plugins
    //newPage() creates new page in the browser
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://app-dev.workongrid.com/");

    console.log(await page.title());
    expect(page).toHaveTitle("Login | Grid Dev");
});

//if test.only is called then only that is function is called.
test("Page Playwright test", async ({page})=>{
    await page.goto("https://app.workongrid.com/");
    console.log(await page.title());
});

test("builder url with incorect org id", async({page})=>{
    await page.goto("https://builder.workongrid.com/");

    await page.locator("#login_organization_id").fill("home");
    await page.locator("[id='login_username']").fill("chandana@workongrid.com");
    await page.locator("[type*='password']").fill("Chandana@12345");
    await page.locator("[type*='submit']").click();

    console.log(await page.getByText("Organization Id is invalid").textContent());
    await expect(page.getByText("Organization Id is invalid")).toBeVisible();
});

test("Accessing Multiple locators with nth() or first() and fetching all elements as list", async({page})=>{
    await page.goto("https://builder.workongrid.com/");

    const orgId = page.locator("#login_organization_id");
    const emailId = page.locator("[id='login_username']");
    const password = page.locator("[type*='password']");
    const submitButton = page.locator("[type*='submit']");
    const cardTitles = page.locator(".homepageBuilder-builderList-builderCard-wrapper div.builderCard-contentSection-title span");

    await orgId.fill("homepage");
    await emailId.fill("chandana@workongrid.com");
    await password.fill("Chandana@12345");
    await submitButton.click();

    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});

test("Wait dynamically using service based applications", async({page})=>{
    await page.goto("https://builder.workongrid.com/");

    const orgId = page.locator("#login_organization_id");
    const emailId = page.locator("[id='login_username']");
    const password = page.locator("[type*='password']");
    const submitButton = page.locator("[type*='submit']");
    const cardTitles = page.locator(".homepageBuilder-builderList-builderCard-wrapper div.builderCard-contentSection-title span");

    await orgId.fill("homepage");
    await emailId.fill("chandana@workongrid.com");
    await password.fill("Chandana@12345");
    await submitButton.click();

    // await page.waitForLoadState('networkidle');
    await cardTitles.first().waitFor();

    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
});

test("Dropdown, Radio buttons", async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator("#username");
    const password = page.locator('#password');
    const dropdown = page.locator("select.form-control");
    const userRadioButton = page.locator("span.checkmark");
    const okayPopupButton = page.locator("#okayBtn");
    const agreeCheckbox = page.locator('#terms');
    const documentLink = page.locator('[href*=documents-request]');

    await dropdown.selectOption("consult");
    await userRadioButton.last().click();
    await okayPopupButton.click();

    console.log(await userRadioButton.last().isChecked());
    await expect(userRadioButton.last()).toBeChecked();

    await agreeCheckbox.click();
    await expect(agreeCheckbox).toBeChecked();
    await agreeCheckbox.uncheck();

    expect(await agreeCheckbox.isChecked()).toBeFalsy(); //in this await is added inside expect because action is performed inside that
    await expect(documentLink).toHaveAttribute("class","blinkingText");
});

test("Handling parent and child tabs", async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    const documentLink = page.locator('[href*=documents-request]');
    const userName = page.locator("#username");

    const [newPage] = await Promise.all([
    context.waitForEvent('page'), //listens for any new page pending, rejected or fullfilled. This promise iterate until all promises are fullfilled.
    documentLink.click(),
    ]);

    const redText = newPage.locator('.red');

    const text = await redText.textContent();
    console.log(text);
    const domain = await text.split('@')[1].split(" ")[0];
    console.log(domain);

    await userName.fill(domain);

    console.log(await userName.inputValue());

});


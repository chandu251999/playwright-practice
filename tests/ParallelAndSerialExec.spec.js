const {test, expect} = require("@playwright/test");

test.describe.configure({mode: 'serial'});

test("Goback and forward", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto('https://google.com');
    await page.goBack();
    await page.goForward();

});

test("Hidden Validations", async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const hideOrShow = page.getByRole('textbox', { name: 'Hide/Show Example' });
    const hideButton = page.getByRole('button', { name: 'Hide' });

    await expect(hideOrShow).toBeVisible();
    await hideButton.click();
    await expect(hideOrShow).toBeHidden();

});

test("Alerts and Mouseover" , async ({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    page.on('dialog',dialog => dialog.accept());
    // page.on('dialog', dialog => dialog.dismiss());
    await page.locator('#confirmbtn').click();

    await page.locator('#mousehover').hover();
});

test("Handle and Automate Frames" , async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const iframPage = page.frameLocator('#courses-iframe');
    await iframPage.getByRole('link', { name: 'All Access plan' }).click();
    const value = await iframPage.locator('.text h2').textContent();
    console.log(await value.split(" ")[1]);
});

const { test, expect } = require('@playwright/test');

test("Screenshot of entire page and partial element", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    const hideOrShow = page.getByRole('textbox', { name: 'Hide/Show Example' });
    const hideButton = page.getByRole('button', { name: 'Hide' });

    await expect(hideOrShow).toBeVisible();
    await hideOrShow.screenshot({ path: "partialElementSs.png" });
    await hideButton.click();
    await page.screenshot({ path: "screenshot.png" });
});

test("Visual Testing", async({page})=>{
    const gridLogo = page.locator('[src*=grid-login-blue]');
    await page.goto("https://builder.workongrid.com/");
    await page.waitForLoadState('networkidle');
    await gridLogo.waitFor();
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
});


const {test, expect} = require("@playwright/test");

test("Calender Practice", async ({page})=>{

    const year = "2027";
    const month = "June"; 
    const date = "12";
    const monthNumber = "6";
    const expectedList = [monthNumber,date,year]

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator('.react-date-picker__inputGroup').click();
    await page.locator('.react-calendar__navigation__label__labelText').click();
    await page.locator('.react-calendar__navigation__label__labelText').click();
    await page.getByRole('button',{name: year}).click();
    await page.getByRole('button',{name: month}).click();
    await page.getByRole('button',{name: date}).click();

    // const dateLocator = 'input[value="'+date+'"]';
    // const monthLocator = 'input[value="'+monthNumber+'"]';
    // const yearLocator = 'input[value="'+year+'"]';
    const datePicker = page.locator('.react-date-picker__inputGroup__input');

    for(let i=0 ; i<expectedList.length ; i++){
        const actualValue = await datePicker.nth(i).inputValue();
        expect(actualValue).toEqual(expectedList[i]);
    }
    // await expect(datePicker.locator(dateLocator)).toBeVisible();
    // await expect(datePicker.locator(monthLocator)).toBeVisible();
    // await expect(datePicker.locator(yearLocator)).toBeVisible();

});
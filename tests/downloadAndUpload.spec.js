const { test, expect } = require('@playwright/test');
const ExcelJs = require('exceljs');

async function writeExcel(searchText, replaceText, change, filePath, sheetName) {

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheetName);

    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column + change.columnChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {

    let output = { row: -1, column: -1 };

    worksheet.eachRow((row, rowNummber) => {
        row.eachCell((cell, colNumber) => {
            console.log(cell.value);
            if (cell.value === searchText) {
                output.row = rowNummber;
                output.column = colNumber;
            }
        })
    })
    return output;

}

test("Download and Upload excel", async ({ page }) => {
    const searchText = "Apple";
    const updatedValue = '420';
    const filePath = "C:/Users/chand/Downloads/download.xlsx"

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    await download;

    writeExcel(searchText, updatedValue, { rowchange: 0, columnChange: 2 }, filePath, 'Sheet1');

    await page.locator('#fileinput').setInputFiles(filePath);

    const textLocator = page.getByText(searchText);
    const desiredRow = await page.getByRole('row').filter({ has: textLocator });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updatedValue);

})
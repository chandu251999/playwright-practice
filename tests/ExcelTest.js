const ExcelJs = require('exceljs');

async function writeExcel(searchText, replaceText,change, filePath, sheetName) {
    
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheetName);
    
    const output = await readExcel(worksheet,searchText);

    const cell = worksheet.getCell(output.row,output.column+change.columnChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet,searchText) {

    let output = {row: -1,column: -1};

    worksheet.eachRow( (row, rowNummber) =>{
        row.eachCell((cell, colNumber)=>{
            console.log(cell.value);
            if(cell.value === searchText){
                output.row = rowNummber;
                output.column = colNumber;
            }
        })
    })
    return output;
    
}

writeExcel("Apple", 420,{rowchange: 0,columnChange:2},"D:/Playwright/Excel/download.xlsx",'Sheet1');
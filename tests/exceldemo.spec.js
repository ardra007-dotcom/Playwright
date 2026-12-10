const { test, expect } = require('@playwright/test');
const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

test('Download Excel and update cell value', async ({ page }) => {

    // Step 1: Open the website
    await page.goto('https://selenium.qabible.in/index.php');

    // Step 2: Click on Table menu
    await page.getByText('Table', { exact: true }).click();

    // Step 3: Click on Table Data Download
    await page.getByText('Table Data Download', { exact: true }).click();

    // Step 4: Click on Excel and download the file
    const downloadPromise = page.waitForEvent('download');

    await page.getByText('Excel', { exact: true }).click();

    const download = await downloadPromise;

    // Step 5: Save the downloaded Excel file
    const downloadFolder = path.join(__dirname, 'downloads');

    if (!fs.existsSync(downloadFolder)) {
        fs.mkdirSync(downloadFolder, { recursive: true });
    }

    const filePath = path.join(
        downloadFolder,
        download.suggestedFilename()
    );

    await download.saveAs(filePath);

    console.log('Excel file downloaded:', filePath);

    // Step 6: Read and update Excel file
    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Sheet1');

    expect(worksheet).toBeTruthy();

    let output = await readExcelFile(worksheet, 'Bradley Greer');

    expect(output.row).not.toBe(-1);

    // Step 7: Select the cell two columns to the right
    let cell = worksheet.getCell(output.row, output.col + 2);

    // Step 8: Change the cell value
    cell.value = 'New York';

    // Step 9: Save the updated Excel file
    await workbook.xlsx.writeFile(filePath);

    console.log('Value changed successfully');

});

// Function to search for a value in Excel
async function readExcelFile(worksheet, selectValue) {

    let output = { row: -1, col: -1 };

    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            if (cell.value === selectValue) {
                output.row = rowNumber;
                output.col = colNumber;
            }

        });

    });

    return output;
}
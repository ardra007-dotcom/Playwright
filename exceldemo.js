const ExcelJs=require("exceljs")
async function writeExcelFile(filePath,selectValue,changeValue)
{
const workBook=new ExcelJs.Workbook() //creation of workbook object
    await workBook.xlsx.readFile(filePath);
    const workSheet=workBook.getWorksheet("Sheet1");
    let output=await readExcelFile(workSheet,selectValue);
    let cell=workSheet.getCell(output.row,output.col+2)
    cell.value=changeValue;
    await workBook.xlsx.writeFile(filePath);
    console.log("Value changed");
}
async function readExcelFile(workSheet,selectValue)
{
    let output={row:-1,col:-1};
    workSheet.eachRow((row,rownumber)=>{
        row.eachCell((cell,colnumber)=>{
            //console.log(cell.value);
            if(cell.value===selectValue)
            {
                output.row=rownumber;
                output.col=colnumber;
            }
        })
    })
    return output
}
writeExcelFile("C:/Users/ardra/Downloads/Obsqura Testing.xlsx","Bradley Greer","New York");
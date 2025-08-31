import * as XLSX from "xlsx";

export const loadPortfolioData = async () => {
  // fetch Excel file from public folder
  const response = await fetch("/historical_nav.xlsx");
  const arrayBuffer = await response.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: "array" });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json(sheet);
  return jsonData;
};

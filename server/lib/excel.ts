import ExcelJS from "exceljs";
import type { CellData, ScoreSettings } from "@shared/schema";

interface MatrixData {
  name: string;
  topics: string[];
  cells: Record<string, CellData>;
  scoreSettings: ScoreSettings;
}

const LEVELS = ["Nhận biết", "Thông hiểu", "Vận dụng"];

export async function exportMatrixToExcel(data: MatrixData): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Ma Trận Đề Kiểm Tra");

  // Title
  worksheet.mergeCells("A1:F1");
  const titleCell = worksheet.getCell("A1");
  titleCell.value = "MA TRẬN ĐỀ KIỂM TRA";
  titleCell.font = { bold: true, size: 16 };
  titleCell.alignment = { horizontal: "center", vertical: "middle" };

  // Matrix name
  worksheet.mergeCells("A2:F2");
  const nameCell = worksheet.getCell("A2");
  nameCell.value = data.name || "Chưa đặt tên";
  nameCell.font = { size: 12 };
  nameCell.alignment = { horizontal: "center" };

  // Headers
  worksheet.addRow([]);
  const headerRow = worksheet.addRow([
    "Chủ đề",
    `Nhận biết\n(${data.scoreSettings.knowledge}%)`,
    `Thông hiểu\n(${data.scoreSettings.comprehension}%)`,
    `Vận dụng\n(${data.scoreSettings.application}%)`,
    "Tổng",
    "Điểm",
  ]);
  headerRow.font = { bold: true };
  headerRow.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
  headerRow.height = 40;

  // Style header
  headerRow.eachCell((cell) => {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFE0E0E0" },
    };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
  });

  // Data rows
  data.topics.forEach((topic, topicIdx) => {
    const rowData: any[] = [topic];

    let topicTotal = 0;
    let topicScore = 0;

    LEVELS.forEach((_, levelIdx) => {
      const cellKey = `${topicIdx}-${levelIdx}`;
      const cellData = data.cells[cellKey] || {
        multipleChoice: 0,
        trueFalse: 0,
        essay: 0,
      };

      const total =
        cellData.multipleChoice + cellData.trueFalse + cellData.essay;
      const score =
        cellData.multipleChoice * 0.25 +
        cellData.trueFalse * 1 +
        cellData.essay * 1;

      topicTotal += total;
      topicScore += score;

      rowData.push(total > 0 ? total : "-");
    });

    rowData.push(topicTotal);
    rowData.push(topicScore.toFixed(2));

    const dataRow = worksheet.addRow(rowData);
    dataRow.eachCell((cell, colNumber) => {
      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
      if (colNumber > 1) {
        cell.alignment = { horizontal: "center" };
      }
    });
  });

  // Total row
  const totalRow: any[] = ["Tổng cộng"];
  let grandTotal = 0;
  let grandScore = 0;

  LEVELS.forEach((_, levelIdx) => {
    let levelTotal = 0;
    data.topics.forEach((_, topicIdx) => {
      const cellKey = `${topicIdx}-${levelIdx}`;
      const cellData = data.cells[cellKey] || {
        multipleChoice: 0,
        trueFalse: 0,
        essay: 0,
      };
      levelTotal += cellData.multipleChoice + cellData.trueFalse + cellData.essay;
    });
    totalRow.push(levelTotal);
    grandTotal += levelTotal;
  });

  data.topics.forEach((_, topicIdx) => {
    LEVELS.forEach((_, levelIdx) => {
      const cellKey = `${topicIdx}-${levelIdx}`;
      const cellData = data.cells[cellKey] || {
        multipleChoice: 0,
        trueFalse: 0,
        essay: 0,
      };
      grandScore +=
        cellData.multipleChoice * 0.25 +
        cellData.trueFalse * 1 +
        cellData.essay * 1;
    });
  });

  totalRow.push(grandTotal);
  totalRow.push(grandScore.toFixed(2));

  const totalRowObj = worksheet.addRow(totalRow);
  totalRowObj.font = { bold: true };
  totalRowObj.eachCell((cell) => {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FFE0E0E0" },
    };
    cell.border = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };
    cell.alignment = { horizontal: "center" };
  });

  // Column widths
  worksheet.columns = [
    { width: 30 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
    { width: 15 },
  ];

  return await workbook.xlsx.writeBuffer() as Buffer;
}

import fs from "fs";
import * as XLSX from "xlsx";
import { connectDB } from "@/lib/db";
import ExcelData from "@/models/ExcelData";

export async function uploadExcelAndSave(filePath, originalName) {
	await connectDB();

	const file = fs.readFileSync(filePath);
	const workbook = XLSX.read(file, { type: "buffer" });
	const sheet = workbook.Sheets[workbook.SheetNames[0]];

	const rows = XLSX.utils.sheet_to_json(sheet);

	const excelDoc = new ExcelData({
		fileName: originalName,
		data: rows,
	});

	await excelDoc.save();

	return { message: `Excel "${originalName}" uploaded and saved.` };
}

export async function fetchAllExcelData() {
	await connectDB();
	return ExcelData.find().sort({ uploadedAt: -1 });
}

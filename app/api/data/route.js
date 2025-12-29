export const runtime = "nodejs";import { fetchAllExcelData } from "@/controllers/excelController";

export async function GET() {
	const files = await fetchAllExcelData();

	const response = files.map((file) => ({
		fileName: file.fileName,
		uploadedAt: file.uploadedAt,
		columns: file.data[0] ? Object.keys(file.data[0]) : [],
		rows: file.data,
	}));

	return Response.json(response);
}

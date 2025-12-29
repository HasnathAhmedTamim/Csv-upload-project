export const runtime = "nodejs";
import path from "path";
import fs from "fs";
import { uploadExcelAndSave } from "@/controllers/excelController";

export async function POST(req) {
	try {
		console.log("Upload request received");
		const uploadDir = path.join(process.cwd(), "uploads");
		if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

		const formData = await req.formData();
		const file = formData.get("file");

		console.log("File received:", file?.name, file?.type, file?.size);

		if (!file || !(file instanceof File)) {
			console.error("No file in request");
			return Response.json({ error: "No file uploaded" }, { status: 400 });
		}

		const originalName = file.name;
		const buffer = Buffer.from(await file.arrayBuffer());
		const filePath = path.join(uploadDir, `${Date.now()}-${originalName}`);

		console.log("Saving to:", filePath);
		fs.writeFileSync(filePath, buffer);

		console.log("Processing Excel...");
		const result = await uploadExcelAndSave(filePath, originalName);
		console.log("Upload successful:", result);
		return Response.json(result);
	} catch (error) {
		console.error("Upload error:", error);
		return Response.json(
			{ error: error.message || "Upload failed" },
			{ status: 500 }
		);
	}
}

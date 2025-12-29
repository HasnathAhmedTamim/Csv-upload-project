import mongoose from "mongoose";

const ExcelDataSchema = new mongoose.Schema(
	{
		fileName: { type: String, required: true },
		data: { type: Array, default: [] },
		uploadedAt: { type: Date, default: Date.now },
	},
	{ timestamps: true }
);

export default mongoose.models.ExcelData ||
	mongoose.model("ExcelData", ExcelDataSchema);

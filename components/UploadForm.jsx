"use client";
import { useState } from "react";

export default function UploadForm({ onSuccess }) {
	const [file, setFile] = useState(null);
	const [msg, setMsg] = useState("");
	const [loading, setLoading] = useState(false);

	const upload = async () => {
		if (!file) return alert("Please select an Excel file first");

		setLoading(true);
		setMsg("");

		try {
			const formData = new FormData();
			formData.append("file", file);

			const res = await fetch("/api/upload", {
				method: "POST",
				body: formData,
			});

			const data = await res.json();

			if (!res.ok) {
				setMsg(`❌ Error: ${data.error || "Upload failed"}`);
			} else {
				setMsg(`✅ ${data.message || "Upload successful!"}`);
				setFile(null);
				if (onSuccess) onSuccess();
			}
		} catch (error) {
			setMsg(`Error: ${error.message}`);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="bg-gray-50 p-5 rounded-lg border border-gray-200">
			<div className="flex gap-3 items-center flex-wrap">
				<input
					type="file"
					accept=".xlsx,.xls"
					onChange={(e) => setFile(e.target.files[0])}
					className="flex-1 min-w-[200px] p-2.5 border border-gray-300 rounded"
				/>
				<button 
					onClick={upload} 
					disabled={loading || !file}
					className="px-8 py-2.5 bg-blue-600 text-white rounded font-medium disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-blue-700"
				>
					{loading ? "Uploading..." : "Upload Excel File"}
				</button>
			</div>
			{msg && (
				<p className={`mt-4 p-2.5 rounded ${
					msg.includes("❌") ? "bg-red-50 text-red-800" : "bg-green-50 text-green-800"
				}`}>
					{msg}
				</p>
			)}
		</div>
	);
}

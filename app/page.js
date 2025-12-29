"use client";
import UploadForm from "@/components/UploadForm";
import { useState } from "react";

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <main className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-5">Excel File Upload</h1>
      
      <UploadForm onSuccess={handleUploadSuccess} />
      
      <hr className="my-10 border-gray-300" />
      
      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Uploaded Files (Database)</h2>
        <DataDisplay key={refreshKey} />
      </div>
    </main>
  );
}

function DataDisplay() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useState(() => {
    fetch("/api/data")
      .then(res => res.json())
      .then(setData)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-gray-600">Loading...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (data.length === 0) return <p className="text-gray-600">No files uploaded yet.</p>;

  return (
    <div>
      {data.map((file, idx) => (
        <div key={idx} className="mb-8 border border-gray-300 p-4 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">{file.fileName}</h3>
         
          {file.rows.length > 0 && (
            <div className="overflow-x-auto mt-4">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-400">
                    {file.columns.map(col => (
                      <th key={col} className="p-2 text-left border border-gray-300">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {file.rows.slice(0, 5).map((row, i) => (
                    <tr key={i}>
                      {file.columns.map(col => (
                        <td key={col} className="p-2 border border-gray-300">{row[col]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {file.rows.length > 5 && (
                <p className="text-sm text-gray-600 mt-2">...and {file.rows.length - 5} more rows</p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export const runtime = "nodejs";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  
  return Response.json({
    message: "Excel Data API",
    version: "1.0",
    endpoints: {
      getAllFiles: {
        url: `${baseUrl}/api/data`,
        method: "GET",
        description: "Get all uploaded Excel files with their data",
        example: `curl ${baseUrl}/api/data`
      },
      uploadFile: {
        url: `${baseUrl}/api/upload`,
        method: "POST",
        description: "Upload a new Excel file",
        example: `curl -X POST -F "file=@yourfile.xlsx" ${baseUrl}/api/upload`
      }
    },
    usage: "Visit the endpoints above to access Excel data in JSON format"
  });
}

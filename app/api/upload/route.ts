import { NextResponse } from "next/server";

export async function GET() {
  // Return a mock list of uploaded documents
  const files = [
    { name: "Product_Specs.pdf", status: "Indexed", size: "2.4 MB" },
    { name: "Knowledge_Q1.md", status: "Processing", size: "14 KB" },
  ];
  return NextResponse.json({ files });
}

export async function POST(request: Request) {
  const form = await request.formData();
  const files = form.getAll("files");
  // Fake processing
  const chunks = files.length * 12;
  return NextResponse.json({ ok: true, chunks });
}

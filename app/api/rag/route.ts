import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const question = body?.question || "unknown";

    // Mock answer and context
    const text = `Answer: Supplier A has a lead time of 7 days.`;
    const context = `...as per contract clause 4.2 where Supplier A agrees to a lead time of 7 days.`;

    return NextResponse.json({ text, context, sources: ["Product_Specs.pdf"] });
  } catch (err: any) {
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}

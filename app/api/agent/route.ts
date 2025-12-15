import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    issue: { sku: "SKU-102", warehouse: "Warehouse-2" },
    recommendation: { qty: 85 },
    reasoning:
      "Stock below safety level, recent demand trending up, supplier lead time requires reorder to avoid stockout.",
    context:
      "Referenced document: Supplier_Contracts.pdf (clause 4.2) and recent sales CSV",
  };
  return NextResponse.json(data);
}

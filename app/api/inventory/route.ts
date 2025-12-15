import { NextResponse } from "next/server";

export async function GET() {
  const rows = [
    {
      sku: "SKU-101",
      warehouse: "Warehouse-1",
      onhand: 120,
      safety: 50,
      leadTime: 7,
      avgDemand: 10,
    },
    {
      sku: "SKU-102",
      warehouse: "Warehouse-2",
      onhand: 30,
      safety: 80,
      leadTime: 14,
      avgDemand: 6,
    },
    {
      sku: "SKU-103",
      warehouse: "Warehouse-1",
      onhand: 500,
      safety: 100,
      leadTime: 10,
      avgDemand: 20,
    },
  ];
  return NextResponse.json({ rows });
}

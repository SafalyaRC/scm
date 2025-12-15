"use client";
import { useEffect, useState } from "react";
import Card from "../components/Card";
import InventoryTable from "../components/InventoryTable";

export default function InventoryPage() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/inventory");
      const json = await res.json();
      setRows(json.rows || []);
    }
    load();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Inventory</h1>
      <p className="text-sm text-gray-400 mb-6">
        Structured inventory data used by the agent.
      </p>

      <Card>
        <div className="mb-4 flex items-center gap-2">
          <label className="bg-[#0f172a] px-3 py-2 rounded cursor-pointer">
            Upload CSV
            <input type="file" accept=".csv" className="hidden" />
          </label>
        </div>

        <InventoryTable rows={rows} />
      </Card>
    </div>
  );
}

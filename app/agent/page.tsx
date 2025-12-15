"use client";
import { useEffect, useState } from "react";
import Card from "../components/Card";

export default function AgentPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/agent");
      const json = await res.json();
      setData(json);
    }
    load();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Agent Decisions</h1>
      <p className="text-sm text-gray-400 mb-6">
        Agentic reasoning and decision-making output.
      </p>

      <Card>
        {!data && <div className="text-sm text-gray-400">Loading...</div>}
        {data && (
          <div className="space-y-4">
            <div className="bg-red-700 text-white p-3 rounded">
              Low stock detected: {data.issue?.sku} · {data.issue?.warehouse}
            </div>

            <div>
              <div className="text-sm text-gray-300 font-semibold">
                Decision summary
              </div>
              <div className="mt-2">
                Reorder {data.recommendation?.qty} units for {data.issue?.sku}{" "}
                at {data.issue?.warehouse}.
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-300 font-semibold">
                Reasoning
              </div>
              <div className="mt-2 text-sm text-gray-200 bg-[#071122] p-3 rounded">
                {data.reasoning}
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-300 font-semibold">
                Referenced context
              </div>
              <div className="mt-2 text-xs text-gray-400">{data.context}</div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

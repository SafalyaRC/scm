"use client";
import { useState } from "react";
import Card from "../components/Card";

export default function AskPage() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        body: JSON.stringify({ question: q }),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      setAnswer(json);
    } catch (err) {
      setAnswer({ error: "Request failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Ask Questions</h1>
      <p className="text-sm text-gray-400 mb-6">
        Ask RAG-powered questions over your uploaded documents.
      </p>

      <Card>
        <div className="flex gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ask your question..."
            className="flex-1 bg-[#0f172a] border border-gray-700 text-gray-200 rounded px-3 py-2"
          />
          <button
            onClick={submit}
            className="bg-blue-600 px-4 py-2 rounded text-white"
            disabled={loading}
          >
            {loading ? "..." : "Ask"}
          </button>
        </div>
      </Card>

      {answer && (
        <Card className="mt-4" title="Answer">
          {answer.error ? (
            <div className="text-red-400">{answer.error}</div>
          ) : (
            <>
              <div className="mb-2 text-sm">{answer.text}</div>
              <div className="text-xs text-gray-400">Context:</div>
              <div className="bg-[#071122] p-3 rounded text-sm mt-2">
                {answer.context}
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
}

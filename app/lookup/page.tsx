"use client";
import { useState } from "react";
import { config } from "@/lib/stellar";

export default function Lookup() {
  const [communityId, setCommunityId] = useState("");
  const [wallet, setWallet] = useState("");
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);

  async function lookup() {
    if (!communityId || !wallet || !config.apiBaseUrl) return;
    setLoading(true);
    try {
      const res = await fetch(`${config.apiBaseUrl}/communities/${communityId}/members/${wallet}/access`);
      setResult(await res.json());
    } catch {
      setResult({ error: "API unavailable" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Member Lookup</h2>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <input value={communityId} onChange={(e) => setCommunityId(e.target.value)} placeholder="Community ID" type="number" style={{ padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4, width: 140 }} />
        <input value={wallet} onChange={(e) => setWallet(e.target.value)} placeholder="Wallet address" style={{ flex: 1, padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4, minWidth: 300 }} />
        <button onClick={lookup} disabled={loading} style={{ padding: "0.5rem 1rem", background: "#7c3aed", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
          Lookup
        </button>
      </div>
      {result && (
        <pre style={{ padding: "1rem", background: "#111", borderRadius: 8, overflow: "auto", fontSize: "0.85rem" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}

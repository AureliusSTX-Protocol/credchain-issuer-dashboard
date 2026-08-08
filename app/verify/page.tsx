"use client";
import { useState } from "react";
import { config } from "@/lib/stellar";

export default function Verify() {
  const [communityId, setCommunityId] = useState("");
  const [wallet, setWallet] = useState("");
  const [mode, setMode] = useState("indexed");
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(false);

  async function verify() {
    if (!communityId || !wallet || !config.apiBaseUrl) return;
    setLoading(true);
    try {
      const res = await fetch(config.apiBaseUrl + "/communities/" + communityId + "/members/" + wallet + "/access?consistency=" + mode);
      setResult(await res.json());
    } catch {
      setResult({ error: "Verification failed" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>Access Verification</h2>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem", flexWrap: "wrap" }}>
        <input value={communityId} onChange={(e) => setCommunityId(e.target.value)} placeholder="Community ID" type="number" style={{ padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4, width: 140 }} />
        <input value={wallet} onChange={(e) => setWallet(e.target.value)} placeholder="Wallet address" style={{ flex: 1, padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4, minWidth: 300 }} />
      </div>
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <select value={mode} onChange={(e) => setMode(e.target.value)} style={{ padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4 }}>
          <option value="indexed">Indexed (cached)</option>
          <option value="chain">Chain (direct)</option>
        </select>
        <button onClick={verify} disabled={loading} style={{ padding: "0.5rem 1rem", background: "#7c3aed", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
          Verify
        </button>
      </div>
      {result && (
        <div>
          {result.hasAccess !== undefined && (
            <div style={{ padding: "0.75rem 1rem", borderRadius: 8, marginBottom: "0.75rem", background: result.hasAccess ? "#064e3b" : "#451a03", color: result.hasAccess ? "#6ee7b7" : "#fbbf24" }}>
              {result.hasAccess ? "ACCESS GRANTED" : "ACCESS DENIED"}
            </div>
          )}
          <pre style={{ padding: "1rem", background: "#111", borderRadius: 8, overflow: "auto", fontSize: "0.85rem" }}>
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

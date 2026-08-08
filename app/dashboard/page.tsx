"use client";
import { useState, useEffect } from "react";
import { useFreighter } from "@/lib/wallet";
import { createCommunity } from "@/lib/transactions";
import { config } from "@/lib/stellar";
import Link from "next/link";

interface Community { id: number; name: string; admin: string; created_at: number; }

export default function Dashboard() {
  const { connected, address, sign } = useFreighter();
  const [communities, setCommunities] = useState<Community[]>([]);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (config.apiBaseUrl) {
      fetch(`${config.apiBaseUrl}/communities?limit=20`)
        .then((r) => r.json())
        .then((d) => setCommunities(d.data || []))
        .catch(() => {});
    }
  }, []);

  async function handleCreate() {
    if (!connected || !address || !name.trim()) return;
    setLoading(true);
    setStatus("Building transaction...");
    try {
      const txHash = await createCommunity(address, name.trim(), sign);
      setStatus(`Created! TX: ${txHash.slice(0, 10)}...`);
      setName("");
    } catch (e: unknown) {
      setStatus(`Error: ${e instanceof Error ? e.message : "Failed"}`);
    } finally {
      setLoading(false);
    }
  }

  if (!connected) {
    return <p style={{ color: "#888" }}>Connect your wallet to manage communities.</p>;
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{ marginBottom: "1.5rem", padding: "1rem", border: "1px solid #222", borderRadius: 8, background: "#111" }}>
        <h3 style={{ margin: "0 0 0.75rem" }}>Create Community</h3>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Community name" style={{ flex: 1, padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4 }} />
          <button onClick={handleCreate} disabled={loading || !name.trim()} style={{ padding: "0.5rem 1rem", background: "#7c3aed", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
        {status && <p style={{ fontSize: "0.85rem", marginTop: "0.5rem", color: status.startsWith("Error") ? "#f87171" : "#4ade80" }}>{status}</p>}
      </div>

      <h3>Your Communities</h3>
      {communities.length === 0 ? (
        <p style={{ color: "#666" }}>No communities found. Create one above or check your API connection.</p>
      ) : (
        <div style={{ display: "grid", gap: "0.75rem" }}>
          {communities.filter((c) => c.admin === address).map((c) => (
            <Link key={c.id} href={`/communities/${c.id}`} style={{ padding: "1rem", border: "1px solid #222", borderRadius: 8, background: "#111", textDecoration: "none", color: "inherit", display: "block" }}>
              <strong>{c.name}</strong> <span style={{ color: "#666", fontSize: "0.85rem" }}>ID: {c.id}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

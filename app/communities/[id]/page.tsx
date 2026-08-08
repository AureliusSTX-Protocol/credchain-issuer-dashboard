"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useFreighter } from "@/lib/wallet";
import { grantRole, revokeRole } from "@/lib/transactions";
import { config } from "@/lib/stellar";

interface Community { id: number; name: string; admin: string; }
interface Member { member: string; role: string; expires_at: number | null; revoked: boolean; }

export default function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const { connected, address, sign } = useFreighter();
  const [community, setCommunity] = useState<Community | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [grantWallet, setGrantWallet] = useState("");
  const [grantRoleName, setGrantRoleName] = useState("member");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (config.apiBaseUrl) {
      fetch(`${config.apiBaseUrl}/communities/${id}`).then((r) => r.json()).then(setCommunity).catch(() => {});
    }
  }, [id]);

  const isAdmin = connected && address && community?.admin === address;

  async function doGrant() {
    if (!isAdmin || !grantWallet.trim()) return;
    setLoading(true);
    try {
      await grantRole(address!, Number(id), grantWallet.trim(), grantRoleName, null, sign);
      setStatus(`Granted ${grantRoleName} to ${grantWallet.slice(0, 8)}...`);
      setGrantWallet("");
    } catch (e: unknown) {
      setStatus(`Error: ${e instanceof Error ? e.message : "Failed"}`);
    } finally {
      setLoading(false);
    }
  }

  async function doRevoke(member: string) {
    if (!isAdmin) return;
    setLoading(true);
    try {
      await revokeRole(address!, Number(id), member, sign);
      setStatus(`Revoked ${member.slice(0, 8)}...`);
    } catch (e: unknown) {
      setStatus(`Error: ${e instanceof Error ? e.message : "Failed"}`);
    } finally {
      setLoading(false);
    }
  }

  if (!community) return <p>Loading...</p>;

  return (
    <div>
      <h2>{community.name}</h2>
      <p style={{ color: "#888" }}>Admin: {community.admin} {isAdmin ? "(you)" : ""}</p>

      {isAdmin && (
        <div style={{ marginBottom: "1.5rem", padding: "1rem", border: "1px solid #222", borderRadius: 8, background: "#111" }}>
          <h4 style={{ margin: "0 0 0.75rem" }}>Grant Role</h4>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <input value={grantWallet} onChange={(e) => setGrantWallet(e.target.value)} placeholder="Wallet address" style={{ flex: 2, minWidth: 200, padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4 }} />
            <select value={grantRoleName} onChange={(e) => setGrantRoleName(e.target.value)} style={{ padding: "0.5rem", background: "#222", color: "#e0e0e0", border: "1px solid #333", borderRadius: 4 }}>
              <option value="member">member</option>
              <option value="moderator">moderator</option>
              <option value="admin">admin</option>
            </select>
            <button onClick={doGrant} disabled={loading} style={{ padding: "0.5rem 1rem", background: "#7c3aed", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
              Grant
            </button>
          </div>
          {status && <p style={{ fontSize: "0.85rem", marginTop: "0.5rem", color: status.startsWith("Error") ? "#f87171" : "#4ade80" }}>{status}</p>}
        </div>
      )}

      <h3>Members</h3>
      {members.length === 0 ? <p style={{ color: "#666" }}>No members indexed yet.</p> : (
        <div style={{ display: "grid", gap: "0.5rem" }}>
          {members.map((m) => (
            <div key={m.member} style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem", border: "1px solid #222", borderRadius: 6, background: "#111" }}>
              <div>
                <strong>{m.member.slice(0, 8)}...{m.member.slice(-4)}</strong>
                <span style={{ marginLeft: "0.75rem", color: "#7c3aed" }}>{m.role}</span>
                {m.revoked && <span style={{ marginLeft: "0.5rem", color: "#f87171" }}>(revoked)</span>}
              </div>
              {isAdmin && !m.revoked && (
                <button onClick={() => doRevoke(m.member)} style={{ padding: "0.25rem 0.75rem", background: "#333", color: "#f87171", border: "none", borderRadius: 4, cursor: "pointer" }}>
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";
import Link from "next/link";
import { useFreighter } from "@/lib/wallet";

export function Nav() {
  const { connected, address, connect, disconnect, wrongNetwork } = useFreighter();

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 1.5rem", borderBottom: "1px solid #222", background: "#111" }}>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <Link href="/" style={{ fontWeight: 700, fontSize: "1.1rem", color: "#7c3aed", textDecoration: "none" }}>StellarPass</Link>
        <Link href="/dashboard" style={{ color: "#aaa", textDecoration: "none" }}>Dashboard</Link>
        <Link href="/lookup" style={{ color: "#aaa", textDecoration: "none" }}>Lookup</Link>
        <Link href="/verify" style={{ color: "#aaa", textDecoration: "none" }}>Verify</Link>
      </div>
      <div>
        {connected ? (
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            {wrongNetwork && <span style={{ color: "#f87171", fontSize: "0.8rem" }}>Wrong network</span>}
            <span style={{ fontSize: "0.85rem", color: "#7c3aed" }}>{address?.slice(0, 6)}...{address?.slice(-4)}</span>
            <button onClick={disconnect} style={{ padding: "0.3rem 0.75rem", background: "#333", color: "#e0e0e0", border: "none", borderRadius: 4, cursor: "pointer" }}>Disconnect</button>
          </div>
        ) : (
          <button onClick={connect} style={{ padding: "0.4rem 1rem", background: "#7c3aed", color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontWeight: 500 }}>Connect Wallet</button>
        )}
      </div>
    </nav>
  );
}

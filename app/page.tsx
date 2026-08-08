import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", paddingTop: "4rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 800, margin: 0 }}>StellarPass</h1>
      <p style={{ fontSize: "1.15rem", color: "#999", margin: "1rem 0 2rem" }}>
        Wallet-native access control for Stellar communities.
        <br />Create communities, grant roles, and verify membership — all on-chain.
      </p>
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
        <Link href="/dashboard" style={{ padding: "0.75rem 1.5rem", background: "#7c3aed", color: "white", borderRadius: 8, textDecoration: "none", fontWeight: 600 }}>Get Started</Link>
        <Link href="https://github.com/StellarPass/stellarpass-docs" style={{ padding: "0.75rem 1.5rem", background: "#222", color: "#ccc", borderRadius: 8, textDecoration: "none" }}>Documentation</Link>
      </div>
    </div>
  );
}

"use client";

import { FormEvent, useEffect, useState } from "react";
import { useDemoWorkspace } from "@/lib/demo-data";

type Result = { granted: boolean; name?: string; role?: string; community?: string; expiresAt?: string | null; source: string; reason: string };

export default function VerifyPage() {
  const { communities, findMembership, verificationPreset } = useDemoWorkspace();
  const [communityId, setCommunityId] = useState("01");
  const [wallet, setWallet] = useState("GBN5...9YPN");
  const [source, setSource] = useState("indexed");
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!verificationPreset) return;
    setCommunityId(verificationPreset.communityId);
    setWallet(verificationPreset.wallet);
    setResult(null);
  }, [verificationPreset]);

  function verify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const membership = findMembership(communityId, wallet);
    const community = communities.find((item) => item.id === communityId);
    const granted = Boolean(membership && membership.status !== "revoked");
    setResult({
      granted,
      name: membership?.name,
      role: membership?.role,
      community: community?.name,
      expiresAt: membership?.expiresAt,
      source: source === "chain" ? "Direct contract check (mock)" : "Indexed read model (mock)",
      reason: granted ? "This wallet holds an active pass for the selected community." : membership?.status === "revoked" ? "A record exists, but its access has been revoked." : "No active membership record matches this wallet and community.",
    });
  }

  return <section className="app-page"><div className="container">
    <div className="app-heading"><div><span className="eyebrow">Access check</span><h1>Make the decision visible.</h1></div><p>Check a community pass from the perspective of an integration, operator, or member. The reviewer build returns mock results.</p></div>
    <div className="verify-layout">
      <form className="verify-form" onSubmit={verify}>
        <span className="eyebrow">Verification desk</span><h1>Does this wallet belong here?</h1><p>Start with a known demo wallet, or paste an address to see a clear no-access response.</p>
        <div className="field"><label htmlFor="verify-community">Community</label><select id="verify-community" value={communityId} onChange={(event) => setCommunityId(event.target.value)}>{communities.map((community) => <option key={community.id} value={community.id}>{community.name} · #{community.id}</option>)}</select></div>
        <div className="field"><label htmlFor="verify-wallet">Stellar wallet</label><input id="verify-wallet" value={wallet} onChange={(event) => setWallet(event.target.value)} placeholder="G..." /></div>
        <div className="field"><label htmlFor="verify-source">Verification source</label><select id="verify-source" value={source} onChange={(event) => setSource(event.target.value)}><option value="indexed">Indexed read</option><option value="chain">Direct chain check</option></select></div>
        <button className="button button-lime" type="submit">Verify access</button>
      </form>
      <div className="verification-result">
        {!result ? <div className="result-empty">Choose a community and verify a wallet.<br />Try the prefilled member to preview an approved pass.</div> : <div className="result-state">
          <span className={`result-badge ${result.granted ? "granted" : "denied"}`}>{result.granted ? "ACCESS GRANTED" : "ACCESS DENIED"}</span>
          <h2 className="result-title">{result.granted ? "This pass is active." : "No active pass found."}</h2>
          <p className="result-description">{result.reason}</p>
          <div className="result-facts"><div className="result-fact"><span>Community</span><strong>{result.community || "Unknown"}</strong></div><div className="result-fact"><span>Member</span><strong>{result.name || "Not found"}</strong></div><div className="result-fact"><span>Role</span><strong>{result.role || "-"}</strong></div><div className="result-fact"><span>Expiry</span><strong>{result.expiresAt || "No expiry"}</strong></div></div>
          <p className="aside-note">Source: {result.source}. This product review build uses local mock records; no contract call is made.</p>
        </div>}
      </div>
    </div>
  </div></section>;
}

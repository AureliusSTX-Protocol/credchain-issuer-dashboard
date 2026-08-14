"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useDemoWorkspace } from "@/lib/demo-data";
import { useFreighter } from "@/lib/wallet";

export default function Dashboard() {
  const { activity, communities, createCommunity, memberships } = useDemoWorkspace();
  const { address, connected, isDemoWallet, openWalletModal } = useFreighter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [createdCommunity, setCreatedCommunity] = useState<string | null>(null);

  const totalMembers = communities.reduce((sum, community) => sum + community.members, 0);
  const activeMembers = memberships.filter((member) => member.status === "active").length;

  function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;
    const community = createCommunity(name.trim(), description.trim() || "A new StellarPass community.");
    setName("");
    setDescription("");
    setMessage(`${community.name} has been created in the demo workspace.`);
    setCreatedCommunity(community.id);
  }

  return (
    <section className="app-page"><div className="container">
      <div className="app-heading">
        <div><span className="eyebrow">Operator workspace</span><h1>Your communities, in one view.</h1></div>
        <p>{connected ? (isDemoWallet ? "Demo wallet connected. This recording-safe identity never submits a transaction." : `Wallet connected: ${address?.slice(0, 7)}...${address?.slice(-5)}`) : "Choose a demo wallet for the guided flow, or connect Freighter when you are ready."}</p>
      </div>
      <div className="demo-banner"><span><strong>Demo workspace enabled.</strong> Create, grant, revoke, and verify flows update local mock data in this browser.</span>{!connected && <button className="text-button" onClick={openWalletModal}>Choose wallet</button>}</div>

      <div className="dashboard-stats">
        <div className="metric-card"><span>Communities</span><strong>{communities.length}</strong><em>+1 this month</em></div>
        <div className="metric-card"><span>Active passes</span><strong>{totalMembers}</strong><em>+12 this week</em></div>
        <div className="metric-card"><span>Verified today</span><strong>147</strong><em>98.6% successful</em></div>
        <div className="metric-card"><span>Indexed activity</span><strong>{activity.length}</strong><em>Current in demo</em></div>
      </div>

      <div className="workspace-grid">
        <div className="panel">
          <div className="panel-head"><h2>Community portfolio</h2><Link href="/lookup">Member directory</Link></div>
          <div className="community-list">
            {communities.map((community) => <Link href={`/communities/${community.id}`} className="community-row" key={community.id}>
              <span className={`community-mark ${community.color}`}>{community.name.slice(0, 2).toUpperCase()}</span>
              <span className="community-name"><strong>{community.name}</strong><span>{community.description}</span></span>
              <span className="community-cell"><strong>{community.members}</strong>members</span>
              <span className="community-cell"><strong>{community.activeToday}</strong>active today</span>
              <span className="arrow">›</span>
            </Link>)}
          </div>
        </div>
        <aside className="panel create-panel">
          <h2>Create a community</h2><p>Start with a name and a clear reason for members to belong.</p>
          <form onSubmit={handleCreate}>
            <div className="field"><label htmlFor="community-name">Community name</label><input id="community-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Stellar Design Guild" maxLength={32} /></div>
            <div className="field"><label htmlFor="community-description">Short description</label><textarea id="community-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What brings members together?" maxLength={140} /></div>
            <button className="button button-dark" type="submit">Create demo community</button>
          </form>
          {message && <p className="form-status">{message}</p>}
          {createdCommunity && <Link href={`/communities/${createdCommunity}`} className="button button-outline" style={{ marginTop: 12 }}>Continue to membership setup</Link>}
        </aside>
      </div>

      <div className="workspace-grid" style={{ marginTop: 19 }}>
        <div className="panel"><div className="panel-head"><h2>Recent membership activity</h2><span className="filter-count">{activity.length} events</span></div>
          <div className="activity-list">{activity.slice(0, 5).map((item) => <div className="activity-item" key={item.id}><span className={`activity-dot ${item.kind === "revoke" ? "revoke" : item.kind === "update" ? "update" : ""}`} /><span className="activity-copy"><strong>{item.title}</strong><span>{item.detail} · {item.time}</span></span></div>)}</div>
        </div>
        <aside className="panel create-panel"><h2>Access at a glance</h2><p>Use the verification desk for a clear decision and a traceable source of truth.</p><div className="metric-card" style={{ background: "#f4f6f1" }}><span>Active member records</span><strong>{activeMembers}</strong><em>Direct check available</em></div><Link href="/verify" className="button button-outline" style={{ marginTop: 14 }}>Open verification desk</Link></aside>
      </div>
    </div></section>
  );
}

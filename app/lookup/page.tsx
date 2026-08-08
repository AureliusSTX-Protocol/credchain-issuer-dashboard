"use client";

import { useState } from "react";
import { useDemoWorkspace } from "@/lib/demo-data";

export default function LookupPage() {
  const { communities, memberships } = useDemoWorkspace();
  const [query, setQuery] = useState("");
  const [activeCommunity, setActiveCommunity] = useState("all");
  const filtered = memberships.filter((member) => {
    const matchesCommunity = activeCommunity === "all" || member.communityId === activeCommunity;
    const input = query.toLowerCase();
    return matchesCommunity && (!input || member.name.toLowerCase().includes(input) || member.wallet.toLowerCase().includes(input) || member.role.toLowerCase().includes(input));
  });

  return <section className="app-page"><div className="container">
    <div className="app-heading"><div><span className="eyebrow">Member directory</span><h1>See every pass in context.</h1></div><p>Search mock membership records across your workspaces. Use this to preview the operations surface before the indexer is wired in.</p></div>
    <div className="demo-banner"><span><strong>Local demo data.</strong> Filtered records reflect grants and revocations made in this browser.</span><span className="filter-count">{filtered.length} results</span></div>
    <div className="directory-grid">
      <div className="panel create-panel">
        <div className="search-bar"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a name, wallet, or role" /><button className="button button-dark" onClick={() => setQuery("")}>Clear</button></div>
        <table className="member-table"><thead><tr><th>Member</th><th>Community</th><th>Role</th><th>Status</th></tr></thead><tbody>
          {filtered.map((member) => { const community = communities.find((item) => item.id === member.communityId); return <tr key={member.id}><td><span className="member-person"><strong>{member.name}</strong><span>{member.wallet}</span></span></td><td>{community?.name || "Unknown"}</td><td>{member.role}</td><td><span className={`status ${member.status}`}>{member.status}</span></td></tr>; })}
        </tbody></table>
        {filtered.length === 0 && <p className="aside-note">No membership record matches that search.</p>}
      </div>
      <aside className="panel create-panel"><h2>Filter communities</h2><p>Focus the directory on a single membership group.</p><div className="filter-list"><button className={`filter-button ${activeCommunity === "all" ? "active" : ""}`} onClick={() => setActiveCommunity("all")}><span>All communities</span><span className="filter-count">{memberships.length}</span></button>{communities.map((community) => <button className={`filter-button ${activeCommunity === community.id ? "active" : ""}`} key={community.id} onClick={() => setActiveCommunity(community.id)}><span>{community.name}</span><span className="filter-count">{memberships.filter((member) => member.communityId === community.id).length}</span></button>)}</div></aside>
    </div>
  </div></section>;
}

"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { RECORDING_COMMUNITY_ID, RECORDING_MEMBER_WALLET, useDemoWorkspace } from "@/lib/demo-data";

export default function CommunityDetailClient({ communityId }: { communityId: string }) {
  const { communities, grantRole, memberships, revokeRole } = useDemoWorkspace();
  const community = communities.find((item) => item.id === communityId);
  const isRecordingCommunity = communityId === RECORDING_COMMUNITY_ID;
  const [memberName, setMemberName] = useState(isRecordingCommunity ? "Lena Brooks" : "");
  const [wallet, setWallet] = useState(isRecordingCommunity ? RECORDING_MEMBER_WALLET : "");
  const [role, setRole] = useState(isRecordingCommunity ? "Contributor" : "Member");
  const [expiry, setExpiry] = useState("");
  const [message, setMessage] = useState("");

  if (!community) return <section className="app-page"><div className="container"><div className="panel create-panel"><h2>Community not found</h2><p>This demo community has not been generated for the static preview.</p><Link href="/dashboard" className="button button-dark">Return to workspace</Link></div></div></section>;
  const members = memberships.filter((member) => member.communityId === communityId);

  function submitGrant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!memberName.trim() || !wallet.trim()) return;
    grantRole({ name: memberName.trim(), wallet: wallet.trim(), communityId, role, expiresAt: expiry || null });
    setMessage(`${memberName.trim()} now has ${role} access.`);
    setMemberName(isRecordingCommunity ? "Lena Brooks" : "");
    setWallet(isRecordingCommunity ? RECORDING_MEMBER_WALLET : "");
    setExpiry("");
  }

  return <section className="app-page"><div className="container">
    <Link href="/dashboard" className="eyebrow" style={{ textDecoration: "none", marginBottom: 15 }}>Back to workspace</Link>
    <div className="detail-hero">
      <div className="detail-identity"><span className={`community-mark ${community.color}`}>{community.name.slice(0, 2).toUpperCase()}</span><div><h1>{community.name}</h1><p>{community.description}</p></div></div>
      <div className="detail-meta"><div><strong>{community.members}</strong><span>members</span></div><div><strong>{community.roles}</strong><span>roles</span></div><div><strong>{community.activeToday}</strong><span>active today</span></div></div>
    </div>
    <div className="detail-grid">
      <div className="panel"><div className="panel-head"><h2>Membership directory</h2><span className="filter-count">{members.length} records</span></div>
        <table className="member-table"><thead><tr><th>Member</th><th>Role</th><th>Expiry</th><th>Status</th><th /></tr></thead><tbody>
          {members.map((member) => <tr key={member.id}><td><span className="member-person"><strong>{member.name}</strong><span>{member.wallet}</span></span></td><td>{member.role}</td><td>{member.expiresAt || "No expiry"}</td><td><span className={`status ${member.status}`}>{member.status}</span></td><td>{member.status !== "revoked" && <button className="revoke-button" onClick={() => revokeRole(member.id)}>Revoke</button>}</td></tr>)}
        </tbody></table>
      </div>
      <aside className="panel grant-panel"><h2>Grant a pass</h2><p>Roles update the demo workspace immediately. Production would prompt the community admin&apos;s wallet to sign.</p>
        <form onSubmit={submitGrant}>
          <div className="field"><label htmlFor="member-name">Member name</label><input id="member-name" value={memberName} onChange={(event) => setMemberName(event.target.value)} placeholder="e.g. Nia Okafor" /></div>
          <div className="field"><label htmlFor="member-wallet">Stellar wallet</label><input id="member-wallet" value={wallet} onChange={(event) => setWallet(event.target.value)} placeholder="G..." /></div>
          <div className="field"><label htmlFor="member-role">Role</label><select id="member-role" value={role} onChange={(event) => setRole(event.target.value)}><option>Member</option><option>Contributor</option><option>Moderator</option><option>Workshop</option></select></div>
          <div className="field"><label htmlFor="member-expiry">Expiry (optional)</label><input id="member-expiry" value={expiry} onChange={(event) => setExpiry(event.target.value)} placeholder="e.g. Sep 30, 2026" /></div>
          <button type="submit" className="button button-dark">Grant demo access</button>
        </form>
        {message && <p className="form-status">{message}</p>}<p className="aside-note">Community #{community.id} · Created {community.createdAt} · Admin {community.admin}</p>
      </aside>
    </div>
  </div></section>;
}

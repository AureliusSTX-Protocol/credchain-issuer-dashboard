"use client";

import Link from "next/link";
import { useFreighter } from "@/lib/wallet";

export default function Home() {
  const { connect, connected, isConnecting } = useFreighter();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Access is a shared primitive</span>
            <h1>Give your community a <span>native</span> home on Stellar.</h1>
            <p className="hero-copy">StellarPass turns a wallet into a portable membership card. Create communities, assign roles, and verify access without spreadsheets or brittle role syncs.</p>
            <div className="hero-actions">
              <Link href="/dashboard" className="button button-dark">Explore workspace</Link>
              {!connected && <button className="button button-lime" onClick={() => void connect()} disabled={isConnecting}>{isConnecting ? "Connecting..." : "Connect your wallet"}</button>}
            </div>
            <p className="mini-note">Interactive product preview. Community records and activity are mock data for this demo.</p>
          </div>
          <div className="product-stage" aria-label="StellarPass product preview">
            <div className="stage-top"><span className="stage-brand">stellarpass / workspace</span><span className="stage-network">STELLAR TESTNET</span></div>
            <div className="stage-content">
              <span className="eyebrow">Orbit Collective</span>
              <h3>Every member, in context.</h3><p>Community #01 / wallet-gated</p>
              <div className="stage-stats"><div className="stage-stat"><strong>246</strong><span>active members</span></div><div className="stage-stat"><strong>38</strong><span>active today</span></div><div className="stage-stat"><strong>4</strong><span>role types</span></div></div>
              <div className="stage-members">
                <div className="stage-member"><span className="avatar">MC</span><span className="member-copy">Maya Chen<span>GBN5...9YPN</span></span><span className="role-chip">CONTRIBUTOR</span></div>
                <div className="stage-member"><span className="avatar violet">JB</span><span className="member-copy">Jon Bell<span>GCAR...X2NQ</span></span><span className="role-chip">MODERATOR</span></div>
                <div className="stage-member"><span className="avatar lime">AN</span><span className="member-copy">Amara Nwosu<span>GDL9...K8MV</span></span><span className="role-chip">MEMBER</span></div>
              </div>
            </div>
            <div className="stage-toast"><strong>Access granted</strong><span>Role verified from a wallet-native pass.</span></div>
          </div>
        </div>
      </section>

      <section className="proof-strip"><div className="container proof-grid">
        <div className="proof-item"><strong>One pass. Many places.</strong><span>Membership that travels with the wallet, not a single platform.</span></div>
        <div className="proof-item"><strong>Direct</strong><span>Clear roles and explicit expiry rules.</span></div>
        <div className="proof-item"><strong>Portable</strong><span>Built for communities, events, and learning groups.</span></div>
        <div className="proof-item"><strong>Auditable</strong><span>Readable membership activity from grant to revoke.</span></div>
      </div></section>

      <section className="section section-alt"><div className="container">
        <div className="section-head"><div><span className="eyebrow">The access loop</span><h2 className="section-title">Simple for a member. Precise for an admin.</h2></div><p className="section-description">StellarPass keeps a small, legible loop at the center of every community. It is enough for a workshop today and extensible for an ecosystem tomorrow.</p></div>
        <div className="workflow">
          <article className="flow-card"><span className="flow-number">01 / DEFINE</span><h3>Set the boundary</h3><p>Create a community and name the roles that mean something to your members.</p></article>
          <article className="flow-card"><span className="flow-number">02 / ISSUE</span><h3>Grant a pass</h3><p>Assign an address a role, with an optional expiry when access should be time-bound.</p></article>
          <article className="flow-card"><span className="flow-number">03 / VERIFY</span><h3>Check with confidence</h3><p>Let any integration resolve whether a wallet has access at the moment it matters.</p></article>
        </div>
      </div></section>

      <section className="section"><div className="container">
        <div className="section-head"><div><span className="eyebrow">Designed for real groups</span><h2 className="section-title">Enough control without the admin theatre.</h2></div><p className="section-description">A focused product surface for operators: community context, membership history, direct verification, and roles that can be understood at a glance.</p></div>
        <div className="feature-grid">
          <article className="feature-card feature-wide"><span className="feature-symbol">01</span><h3>Community workspaces</h3><p>Keep each group distinct, with its own members, roles, activity stream, and shareable identity.</p></article>
          <article className="feature-card feature-mid"><span className="feature-symbol">+</span><h3>Role-aware membership</h3><p>Use human-readable roles to make access visible to the people who run your community.</p></article>
          <article className="feature-card feature-half"><span className="feature-symbol">?</span><h3>Instant verification</h3><p>Check a wallet from a dedicated access view, then show a crisp grant or deny result.</p></article>
          <article className="feature-card feature-half"><span className="feature-symbol">*</span><h3>Activity you can follow</h3><p>See grants, revocations, and updates in a compact audit trail that never feels like a ledger explorer.</p></article>
        </div>
      </div></section>

      <section className="section"><div className="container data-panel">
        <div className="data-copy"><span className="eyebrow">Thoughtful by default</span><h2>Community membership is not a black box.</h2><p>StellarPass treats access as something that should be clear to the admin, understandable to the member, and easy for another app to verify.</p></div>
        <div className="data-points"><div className="data-point"><strong>Wallet-native</strong><p>Members bring their own identity. There are no passwords or private credential vaults.</p></div><div className="data-point"><strong>Role lifecycle</strong><p>Grant, update, revoke, or set an expiry without losing the story behind a membership.</p></div><div className="data-point"><strong>Clear sources</strong><p>Use a fast indexed view for product UX and direct chain verification when correctness is critical.</p></div><div className="data-point"><strong>Integration-ready</strong><p>Give apps a small, useful access primitive instead of forcing them into a platform.</p></div></div>
      </div></section>

      <section className="cta"><div className="container"><div className="cta-shell"><h2>Build a better threshold for your next community.</h2><Link href="/dashboard" className="button button-dark">Open the workspace</Link></div><footer className="footer"><span>stellarpass / wallet-native access on Stellar</span><span>Product preview - mock data enabled</span></footer></div></section>
    </>
  );
}

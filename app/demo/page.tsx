"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  RECORDING_COMMUNITY_ID,
  RECORDING_MEMBER_WALLET,
  useDemoWorkspace,
} from "@/lib/demo-data";
import { useFreighter } from "@/lib/wallet";

export default function DemoGuidePage() {
  const router = useRouter();
  const {
    communities,
    createCommunity,
    findMembership,
    grantRole,
    resetWorkspace,
    revokeRole,
    setVerificationPreset,
  } = useDemoWorkspace();
  const { connectDemo, isDemoWallet } = useFreighter();

  const community = communities.find((item) => item.id === RECORDING_COMMUNITY_ID);
  const member = findMembership(RECORDING_COMMUNITY_ID, RECORDING_MEMBER_WALLET);

  function resetRecording() {
    resetWorkspace();
    connectDemo();
  }

  function createRecordingCommunity() {
    createCommunity(
      "Stellar Community Lab",
      "A recording-safe demo community for builders, contributors, and workshop members.",
    );
  }

  function grantRecordingPass() {
    grantRole({
      name: "Lena Brooks",
      wallet: RECORDING_MEMBER_WALLET,
      communityId: RECORDING_COMMUNITY_ID,
      role: "Contributor",
      expiresAt: null,
    });
  }

  function openVerification() {
    setVerificationPreset({ communityId: RECORDING_COMMUNITY_ID, wallet: RECORDING_MEMBER_WALLET });
    router.push("/verify");
  }

  return <section className="app-page"><div className="container">
    <div className="app-heading"><div><span className="eyebrow">Recording console</span><h1>Run a clean product story.</h1></div><p>Use this route before recording a Loom. It resets local data, gives you a safe demo wallet, and keeps the full lifecycle deterministic.</p></div>
    <div className="demo-banner"><span><strong>Recording mode.</strong> Every action below uses local mock data. The demo wallet never signs or sends a transaction.</span><button className="text-button" onClick={resetRecording}>Reset recording</button></div>

    <div className="recording-grid">
      <article className={`recording-step ${isDemoWallet ? "complete" : ""}`}><span>01</span><div><h2>Choose the demo wallet</h2><p>Use a clearly labeled, deterministic identity so the recording does not depend on a browser extension.</p><button className="button button-dark" onClick={connectDemo}>{isDemoWallet ? "Demo wallet ready" : "Use demo wallet"}</button></div></article>
      <article className={`recording-step ${community ? "complete" : ""}`}><span>02</span><div><h2>Create the community</h2><p>Create Stellar Community Lab, then continue into the actual static community detail screen.</p>{community ? <Link href="/communities/demo" className="button button-outline">Open Stellar Community Lab</Link> : <button className="button button-dark" onClick={createRecordingCommunity}>Create community</button>}</div></article>
      <article className={`recording-step ${member?.status === "active" ? "complete" : ""}`}><span>03</span><div><h2>Grant a contributor pass</h2><p>Use the community grant form, or load the same action here to prepare the verification step.</p>{!community ? <span className="step-note">Create the community first.</span> : member?.status === "active" ? <button className="button button-outline" onClick={openVerification}>Open prefilled verifier</button> : <button className="button button-dark" onClick={grantRecordingPass}>Grant Lena access</button>}</div></article>
      <article className={`recording-step ${member?.status === "revoked" ? "complete" : ""}`}><span>04</span><div><h2>Revoke and prove the change</h2><p>Use the revoke control in the real community screen, then return here to prefill the denied verification state.</p>{member?.status === "revoked" ? <button className="button button-outline" onClick={openVerification}>Verify access denied</button> : member?.status === "active" ? <Link href="/communities/demo" className="button button-dark">Open revoke control</Link> : <span className="step-note">Grant Lena a pass first.</span>}</div></article>
    </div>

    <div className="panel create-panel" style={{ marginTop: 20 }}><h2>Three-minute Loom arc</h2><p>Landing page and problem framing (0:00–0:35) · demo wallet (0:35–0:50) · create community (0:50–1:20) · grant pass (1:20–1:55) · verify access (1:55–2:20) · revoke and verify denial (2:20–2:55) · next release gate (2:55–3:00).</p><Link href="/" className="button button-outline">Return to landing page</Link></div>
  </div></section>;
}

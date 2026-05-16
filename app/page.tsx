"use client";

import { useMemo, useState } from "react";
import { connectWallet } from "../lib/wallet";
import { issueCredential } from "../lib/stellar";

type IssueForm = {
  studentAddress: string;
  institution: string;
  course: string;
  issuedAt: string;
  credentialHash: string;
};

const initialForm: IssueForm = {
  studentAddress: "",
  institution: "",
  course: "",
  issuedAt: "",
  credentialHash: ""
};

export default function Page() {
  const [form, setForm] = useState<IssueForm>(initialForm);
  const [wallet, setWallet] = useState("");
  const [status, setStatus] = useState("Ready");

  const qrPreview = useMemo(() => {
    if (!form.credentialHash) return "";
    const payload = new URLSearchParams({
      tokenId: "TBD",
      hash: form.credentialHash
    });
    return `/verify?${payload.toString()}`;
  }, [form.credentialHash]);

  function onChange<K extends keyof IssueForm>(key: K, value: IssueForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      if (!wallet) {
        throw new Error("Connect issuer wallet first.");
      }
      setStatus("Submitting transaction...");
      const issuedAtUnix = Math.floor(new Date(form.issuedAt).getTime() / 1000);
      const result = await issueCredential({
        issuerAddress: wallet,
        recipient: form.studentAddress,
        institution: form.institution,
        course: form.course,
        issuedAtUnix,
        credentialHashHex: form.credentialHash
      });
      setStatus(`Submitted: ${result.status} | tx=${result.hash}${result.tokenId ? ` | tokenId=${result.tokenId}` : ""}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Issuance failed.");
    }
  }

  return (
    <main>
      <h1>CredChain Issuer Dashboard</h1>
      <p>Deployable UI baseline for institutions issuing micro-credentials.</p>
      <p>
        <button
          type="button"
          onClick={async () => {
            try {
              const address = await connectWallet();
              setWallet(address);
              setStatus(`Wallet connected: ${address}`);
            } catch (error) {
              setStatus(error instanceof Error ? error.message : "Wallet connection failed.");
            }
          }}
        >
          {wallet ? "Wallet Connected" : "Connect Freighter"}
        </button>
      </p>
      <section className="panel">
        <form onSubmit={onSubmit}>
          <label>
            Student Address
            <input value={form.studentAddress} onChange={(e) => onChange("studentAddress", e.target.value)} required />
          </label>
          <label>
            Institution
            <input value={form.institution} onChange={(e) => onChange("institution", e.target.value)} required />
          </label>
          <label>
            Course
            <input value={form.course} onChange={(e) => onChange("course", e.target.value)} required />
          </label>
          <label>
            Issue Date
            <input type="date" value={form.issuedAt} onChange={(e) => onChange("issuedAt", e.target.value)} required />
          </label>
          <label className="full">
            Credential Hash (hex)
            <input value={form.credentialHash} onChange={(e) => onChange("credentialHash", e.target.value)} required />
          </label>
          <div className="full">
            <button type="submit">Validate Draft Issuance</button>
          </div>
        </form>
      </section>
      <p>Status: {status}</p>
      <p>QR payload preview: <code>{qrPreview || "N/A"}</code></p>
    </main>
  );
}

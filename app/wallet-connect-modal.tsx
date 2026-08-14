"use client";

import { useFreighter } from "@/lib/wallet";

export function WalletConnectModal() {
  const {
    closeWalletModal,
    connectDemo,
    connectFreighter,
    error,
    isConnecting,
    walletModalOpen,
  } = useFreighter();

  if (!walletModalOpen) return null;

  return (
    <div className="wallet-modal-backdrop" role="presentation" onMouseDown={closeWalletModal}>
      <section className="wallet-modal" role="dialog" aria-modal="true" aria-labelledby="wallet-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" aria-label="Close wallet connection options" onClick={closeWalletModal}>x</button>
        <span className="eyebrow">Choose an identity</span>
        <h2 id="wallet-modal-title">Connect for the right moment.</h2>
        <p>Use the demo wallet for the guided recording flow, or connect Freighter to show the real Stellar wallet path.</p>
        <button className="wallet-choice demo-choice" onClick={connectDemo}>
          <span className="choice-mark">D</span>
          <span><strong>Use demo wallet</strong><small>Preloaded local data. Never signs or submits.</small></span>
          <span className="arrow">›</span>
        </button>
        <button className="wallet-choice" onClick={() => void connectFreighter()} disabled={isConnecting}>
          <span className="choice-mark freighter-mark">F</span>
          <span><strong>{isConnecting ? "Connecting Freighter..." : "Connect Freighter"}</strong><small>Real browser wallet connection on Stellar Testnet.</small></span>
          <span className="arrow">›</span>
        </button>
        {error && <p className="form-status error">{error}</p>}
        <p className="modal-note">This reviewer build uses mock membership data. A real Freighter connection is available, but no contract transaction is sent from demo mode.</p>
      </section>
    </div>
  );
}

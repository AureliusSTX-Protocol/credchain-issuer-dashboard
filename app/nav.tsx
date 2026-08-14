"use client";
import Link from "next/link";
import { useFreighter } from "@/lib/wallet";

export function Nav() {
  const { address, connected, disconnect, error, isDemoWallet, openWalletModal, wrongNetwork } = useFreighter();

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <Link href="/" className="brand" aria-label="StellarPass home">
          <span className="brand-mark">S</span>
          <span>stellarpass</span>
        </Link>
        <div className="nav-links">
          <Link href="/dashboard">Workspace</Link>
          <Link href="/lookup">Members</Link>
          <Link href="/verify">Verify</Link>
          <Link href="/demo">Demo guide</Link>
        </div>
        <div className="nav-actions">
          {wrongNetwork && <span className="network-warning">Switch to Testnet</span>}
          {error && !connected && <span className="wallet-error" title={error}>Wallet unavailable</span>}
        {connected ? (
          <div className="wallet-menu">
            <span className="wallet-dot" />
            <span>{isDemoWallet ? "Demo wallet" : `${address?.slice(0, 5)}...${address?.slice(-4)}`}</span>
            <button className="text-button" onClick={disconnect}>Disconnect</button>
          </div>
        ) : (
          <button className="button button-small button-dark" onClick={openWalletModal}>
            Connect wallet
          </button>
        )}
        </div>
      </nav>
    </header>
  );
}

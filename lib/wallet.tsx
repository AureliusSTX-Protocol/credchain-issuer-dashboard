"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  getAddress,
  getNetwork,
  isConnected,
  requestAccess,
  signTransaction,
} from "@stellar/freighter-api";
import { config, isCompatibleNetwork } from "./stellar";

type WalletState = {
  address: string | null;
  network: string | null;
  isConnecting: boolean;
  isInstalled: boolean | null;
  error: string | null;
  connected: boolean;
  wrongNetwork: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  sign: (xdr: string) => Promise<string>;
};

const WalletContext = createContext<WalletState | null>(null);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isInstalled, setIsInstalled] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const installed = await isConnected();
      if (installed.error || !installed.isConnected) {
        setIsInstalled(false);
        return;
      }
      setIsInstalled(true);
      const account = await getAddress();
      if (account.error || !account.address) return;
      const selectedNetwork = await getNetwork();
      setAddress(account.address);
      setNetwork(selectedNetwork.network || null);
    } catch {
      setIsInstalled(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const connect = useCallback(async () => {
    setError(null);
    setIsConnecting(true);
    try {
      const installed = await isConnected();
      if (installed.error || !installed.isConnected) {
        throw new Error("Freighter is not installed. Install the extension to connect a Stellar wallet.");
      }
      const account = await requestAccess();
      if (account.error || !account.address) {
        throw new Error(account.error?.message || "Wallet access was not granted.");
      }
      const selectedNetwork = await getNetwork();
      if (selectedNetwork.error) throw new Error(selectedNetwork.error.message);
      setAddress(account.address);
      setNetwork(selectedNetwork.network || null);
      setIsInstalled(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to connect wallet.");
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setNetwork(null);
    setError(null);
  }, []);

  const sign = useCallback(async (xdr: string) => {
    if (!address) throw new Error("Connect a wallet before signing.");
    const signed = await signTransaction(xdr, { networkPassphrase: config.networkPassphrase });
    if (signed.error || !signed.signedTxXdr) {
      throw new Error(signed.error?.message || "Transaction signing was cancelled.");
    }
    return signed.signedTxXdr;
  }, [address]);

  return (
    <WalletContext.Provider value={{
      address,
      network,
      isConnecting,
      isInstalled,
      error,
      connected: Boolean(address),
      wrongNetwork: !isCompatibleNetwork(network),
      connect,
      disconnect,
      sign,
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useFreighter() {
  const wallet = useContext(WalletContext);
  if (!wallet) throw new Error("useFreighter must be used inside WalletProvider");
  return wallet;
}

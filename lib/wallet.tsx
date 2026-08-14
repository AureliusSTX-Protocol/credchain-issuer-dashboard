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
  isDemoWallet: boolean;
  wrongNetwork: boolean;
  walletModalOpen: boolean;
  openWalletModal: () => void;
  closeWalletModal: () => void;
  connectFreighter: () => Promise<void>;
  connectDemo: () => void;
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
  const [isDemoWallet, setIsDemoWallet] = useState(false);
  const [walletModalOpen, setWalletModalOpen] = useState(false);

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
      setIsDemoWallet(false);
    } catch {
      setIsInstalled(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const connectFreighter = useCallback(async () => {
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
      setIsDemoWallet(false);
      setWalletModalOpen(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to connect wallet.");
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const connectDemo = useCallback(() => {
    setAddress("GA46M2SD7I2GYUNS6Q7XU7YFJVE2B5QVWB5YLUBD7SSJ4BJL6OR6JGQE");
    setNetwork(config.networkPassphrase);
    setIsDemoWallet(true);
    setError(null);
    setWalletModalOpen(false);
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setNetwork(null);
    setError(null);
    setIsDemoWallet(false);
  }, []);

  const sign = useCallback(async (xdr: string) => {
    if (!address) throw new Error("Connect a wallet before signing.");
    if (isDemoWallet) throw new Error("The demo wallet never signs or submits a transaction.");
    const signed = await signTransaction(xdr, { networkPassphrase: config.networkPassphrase });
    if (signed.error || !signed.signedTxXdr) {
      throw new Error(signed.error?.message || "Transaction signing was cancelled.");
    }
    return signed.signedTxXdr;
  }, [address, isDemoWallet]);

  return (
    <WalletContext.Provider value={{
      address,
      network,
      isConnecting,
      isInstalled,
      error,
      connected: Boolean(address),
      isDemoWallet,
      wrongNetwork: !isCompatibleNetwork(network),
      walletModalOpen,
      openWalletModal: () => setWalletModalOpen(true),
      closeWalletModal: () => setWalletModalOpen(false),
      connectFreighter,
      connectDemo,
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

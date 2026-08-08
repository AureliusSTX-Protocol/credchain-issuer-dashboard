"use client";

import { useState, useEffect, useCallback } from "react";
import { isConnected, getAddress, requestAccess, signTransaction, getNetwork } from "@stellar/freighter-api";
import { config } from "./stellar";

export function useFreighter() {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { checkConnection(); }, []);

  async function checkConnection() {
    try {
      const { isConnected: installed, error: err } = await isConnected();
      if (err || !installed) { setError("Freighter not installed"); return; }
      const { address: addr } = await getAddress();
      if (addr) {
        const { network: net } = await getNetwork();
        setConnected(true); setAddress(addr); setNetwork(net);
      }
    } catch { /* */ }
  }

  const connect = useCallback(async () => {
    setError(null);
    try {
      const { isConnected: installed } = await isConnected();
      if (!installed) throw new Error("Freighter extension not installed");
      const { address: addr, error: accessErr } = await requestAccess();
      if (accessErr) throw new Error(accessErr.message);
      const { network: net } = await getNetwork();
      setConnected(true); setAddress(addr); setNetwork(net);
    } catch (e: unknown) { setError(e instanceof Error ? e.message : "Connection failed"); }
  }, []);

  const disconnect = useCallback(() => { setConnected(false); setAddress(null); setNetwork(null); }, []);
  const sign = useCallback(async (xdr: string) => {
    const { signedTxXdr, error: err } = await signTransaction(xdr, { networkPassphrase: config.networkPassphrase });
    if (err) throw new Error(err.message);
    return signedTxXdr;
  }, []);

  const wrongNetwork = network && network !== config.networkPassphrase;
  return { connected, address, network, error, connect, disconnect, sign, wrongNetwork };
}

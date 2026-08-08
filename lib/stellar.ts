import * as StellarSdk from "@stellar/stellar-sdk";

const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet";

export const config = {
  network: NETWORK,
  rpcUrl: process.env.NEXT_PUBLIC_STELLAR_RPC_URL || "https://soroban-testnet.stellar.org",
  contractId: process.env.NEXT_PUBLIC_STELLAR_CONTRACT_ID || "",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  get networkPassphrase() {
    return NETWORK === "mainnet" ? StellarSdk.Networks.PUBLIC : StellarSdk.Networks.TESTNET;
  },
};

export const rpc = new StellarSdk.rpc.Server(config.rpcUrl);

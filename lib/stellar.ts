const NETWORK = process.env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet";
const TESTNET_PASSPHRASE = "Test SDF Network ; September 2015";
const MAINNET_PASSPHRASE = "Public Global Stellar Network ; September 2015";

export const config = {
  network: NETWORK,
  rpcUrl: process.env.NEXT_PUBLIC_STELLAR_RPC_URL || "https://soroban-testnet.stellar.org",
  contractId:
    process.env.NEXT_PUBLIC_STELLAR_CONTRACT_ID ||
    "CBDEMO7XG4A2V4PDW8S7F6Y3K9H1J5M2N8Q4R6T1V3W7X9Y2Z5A6B8C",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  demoMode: process.env.NEXT_PUBLIC_STELLARPASS_DEMO_MODE !== "false",
  get networkPassphrase() {
    return NETWORK === "mainnet" ? MAINNET_PASSPHRASE : TESTNET_PASSPHRASE;
  },
};

export function isCompatibleNetwork(network: string | null): boolean {
  if (!network) return true;
  const normalized = network.toLowerCase();
  if (config.network === "mainnet") {
    return normalized.includes("public") || normalized.includes("mainnet");
  }
  return normalized.includes("test") || network === config.networkPassphrase;
}

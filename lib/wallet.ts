import { getAddress, isConnected, requestAccess, setAllowed } from "@stellar/freighter-api";

export async function connectWallet(): Promise<string> {
  const connected = await isConnected();
  if (!connected.isConnected) {
    throw new Error("Freighter extension is not connected.");
  }

  const allowed = await setAllowed();
  if (allowed.error) {
    throw new Error(allowed.error.message);
  }

  const access = await requestAccess();
  if (access.error || !access.address) {
    throw new Error(access.error?.message || "Wallet access denied.");
  }

  const address = await getAddress();
  if (address.error || !address.address) {
    throw new Error(address.error?.message || "Could not read wallet address.");
  }

  return address.address;
}

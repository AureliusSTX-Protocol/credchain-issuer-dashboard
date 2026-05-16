import * as StellarSdk from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";

export const rpc = new StellarSdk.rpc.Server(
  process.env.NEXT_PUBLIC_SOROBAN_RPC_URL || "https://soroban-testnet.stellar.org"
);

export const networkPassphrase =
  process.env.NEXT_PUBLIC_NETWORK_PASSPHRASE || StellarSdk.Networks.TESTNET;

const horizon = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");

type IssueArgs = {
  issuerAddress: string;
  recipient: string;
  institution: string;
  course: string;
  issuedAtUnix: number;
  credentialHashHex: string;
};

function hexToBytes32(hex: string): Uint8Array {
  const normalized = hex.trim().toLowerCase().replace(/^0x/, "");
  if (!/^[a-f0-9]{64}$/.test(normalized)) {
    throw new Error("credential hash must be 32-byte hex (64 chars).");
  }
  const bytes = new Uint8Array(32);
  for (let i = 0; i < 32; i += 1) {
    bytes[i] = parseInt(normalized.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export async function issueCredential(args: IssueArgs): Promise<{ hash: string; status: string; tokenId?: string }> {
  const contractId = process.env.NEXT_PUBLIC_CREDENTIAL_CONTRACT_ID;
  if (!contractId) {
    throw new Error("Missing NEXT_PUBLIC_CREDENTIAL_CONTRACT_ID.");
  }

  const sourceAccount = await horizon.loadAccount(args.issuerAddress);
  const contract = new StellarSdk.Contract(contractId);

  const tx = new StellarSdk.TransactionBuilder(sourceAccount, {
    fee: StellarSdk.BASE_FEE,
    networkPassphrase
  })
    .addOperation(
      contract.call(
        "issue",
        StellarSdk.Address.fromString(args.recipient).toScVal(),
        StellarSdk.nativeToScVal(args.institution, { type: "string" }),
        StellarSdk.nativeToScVal(args.course, { type: "string" }),
        StellarSdk.nativeToScVal(args.issuedAtUnix, { type: "u64" }),
        StellarSdk.nativeToScVal(hexToBytes32(args.credentialHashHex), { type: "bytes" })
      )
    )
    .setTimeout(60)
    .build();

  const prepared = await rpc.prepareTransaction(tx);
  const signed = await signTransaction(prepared.toXDR(), {
    address: args.issuerAddress,
    networkPassphrase
  });
  if (signed.error || !signed.signedTxXdr) {
    throw new Error(signed.error?.message || "Signing failed.");
  }

  const signedTx = StellarSdk.TransactionBuilder.fromXDR(signed.signedTxXdr, networkPassphrase);
  const submitted = await rpc.sendTransaction(signedTx);
  const hash = submitted.hash;
  let status: string = String(submitted.status);
  let tokenId: string | undefined;

  if (status === "PENDING" && hash) {
    for (let i = 0; i < 12; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const txResult = (await rpc.getTransaction(hash)) as unknown as {
        status: string;
        returnValue?: string;
      };
      status = String(txResult.status);
      if (status !== "NOT_FOUND") {
        if (txResult.returnValue) {
          const scVal = StellarSdk.xdr.ScVal.fromXDR(txResult.returnValue, "base64");
          const value = StellarSdk.scValToNative(scVal);
          tokenId = String(value);
        }
        break;
      }
    }
  }

  return { hash, status, tokenId };
}

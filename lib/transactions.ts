"use client";

import { Contract, TransactionBuilder, Address, xdr } from "@stellar/stellar-sdk";
import { config } from "./stellar";
import { rpc } from "./stellar";

export async function submitTx(signedXdr: string) {
  const tx = TransactionBuilder.fromXDR(signedXdr, config.networkPassphrase);
  const resp = await rpc.sendTransaction(tx);
  if (resp.status === "ERROR") throw new Error("Send failed");
  const result = await rpc.getTransaction(resp.hash);
  if (result.status !== "SUCCESS") throw new Error(result.status);
  return resp.hash;
}

export async function createCommunity(adminAddress: string, name: string, signTx: (xdr: string) => Promise<string>) {
  const contract = new Contract(config.contractId);
  const account = await rpc.getAccount(adminAddress);
  const tx = new TransactionBuilder(account, { fee: "100", networkPassphrase: config.networkPassphrase })
    .addOperation(contract.call("create_community", Address.fromString(adminAddress).toScVal(), xdr.ScVal.scvSymbol(name)))
    .setTimeout(180).build();
  const prepared = await rpc.prepareTransaction(tx);
  const signed = await signTx(prepared.toXDR());
  return submitTx(signed);
}

export async function grantRole(adminAddress: string, communityId: number, member: string, role: string, expiresAt: number | null, signTx: (xdr: string) => Promise<string>) {
  const contract = new Contract(config.contractId);
  const account = await rpc.getAccount(adminAddress);
  const tx = new TransactionBuilder(account, { fee: "100", networkPassphrase: config.networkPassphrase })
    .addOperation(contract.call(
      "grant_role",
      Address.fromString(adminAddress).toScVal(),
      xdr.ScVal.scvU64(new xdr.Uint64(communityId)),
      Address.fromString(member).toScVal(),
      xdr.ScVal.scvSymbol(role),
      expiresAt !== null
        ? xdr.ScVal.scvVec([xdr.ScVal.scvSymbol("Some"), xdr.ScVal.scvU64(new xdr.Uint64(expiresAt))])
        : xdr.ScVal.scvVec([xdr.ScVal.scvSymbol("None")]),
    ))
    .setTimeout(180).build();
  const prepared = await rpc.prepareTransaction(tx);
  const signed = await signTx(prepared.toXDR());
  return submitTx(signed);
}

export async function revokeRole(adminAddress: string, communityId: number, member: string, signTx: (xdr: string) => Promise<string>) {
  const contract = new Contract(config.contractId);
  const account = await rpc.getAccount(adminAddress);
  const tx = new TransactionBuilder(account, { fee: "100", networkPassphrase: config.networkPassphrase })
    .addOperation(contract.call(
      "revoke_role",
      Address.fromString(adminAddress).toScVal(),
      xdr.ScVal.scvU64(new xdr.Uint64(communityId)),
      Address.fromString(member).toScVal(),
    ))
    .setTimeout(180).build();
  const prepared = await rpc.prepareTransaction(tx);
  const signed = await signTx(prepared.toXDR());
  return submitTx(signed);
}

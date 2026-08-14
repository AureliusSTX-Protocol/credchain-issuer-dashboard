# StellarPass App

The frontend product for StellarPass community admins, members, and reviewers.

It presents the complete product surface: a public landing page, community workspace, membership directory, community detail management, and a dedicated access verification desk.

## Current Review Build

This frontend is intentionally deployable before the contract and API environments are live:

- Communities, membership records, activity, grants, revocations, and verification use browser-local mock data.
- Demo state persists in `localStorage`, so a reviewer can move through the product without a backend.
- The Freighter wallet connection path is real: install Freighter, connect, inspect the selected address, detect network mismatch, and sign when integration actions are wired.
- No fake transaction is submitted. Mock product actions are clearly labeled in the UI.
- Mock contract/API configuration is safe to replace later through environment variables.

When integration is enabled, this repo should consume [`@stellarpass/sdk`](https://github.com/StellarPass/stellarpass-sdk) rather than duplicating contract encoding or API logic.

## Product Routes

| Route | Purpose |
|---|---|
| `/` | Public landing page explaining the product and access model |
| `/dashboard` | Admin workspace with community portfolio, metrics, activity, and create flow |
| `/communities/[id]` | Community detail with member table, role grant, expiry, and revoke flow |
| `/lookup` | Search and filter membership records across communities |
| `/verify` | Show granted/denied access with indexed vs direct-chain source language |
| `/demo` | Resettable recording console for the full mock lifecycle |

## Reviewer Walkthrough

1. Open `/` and review the product positioning and visual system.
2. Select `Explore workspace` or `Connect wallet`.
3. On `/dashboard`, create a demo community.
4. Open a community and grant a role to a new member.
5. Revoke an existing role and observe the activity/member status update.
6. Use `/lookup` to search the directory.
7. Use `/verify` with the prefilled wallet for an access-granted result, then try an unknown wallet for access denied.

## Video Demo Mode

Use `/demo` to prepare a deterministic three-minute Loom recording:

1. Select `Use demo wallet` from the wallet chooser.
2. Reset the local workspace before every take.
3. Create `Stellar Community Lab` and continue to `/communities/demo`.
4. Grant the prefilled `Lena Brooks` contributor pass.
5. Open the prefilled verifier to show access granted.
6. Revoke the pass on the community page.
7. Reopen the verifier to show access denied.

The recording console uses browser-local mock data. It must be described as a product preview; it never presents a local result as a submitted Stellar transaction.

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Production static export:

```bash
npm run typecheck
npm run build
# Static output: out/
```

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_STELLARPASS_DEMO_MODE` | `true` | Keep the reviewer build on local mock data |
| `NEXT_PUBLIC_STELLAR_NETWORK` | `testnet` | Wallet network expectation |
| `NEXT_PUBLIC_STELLAR_RPC_URL` | Testnet RPC | Future contract transaction/read endpoint |
| `NEXT_PUBLIC_STELLAR_CONTRACT_ID` | Mock value | Future deployed StellarPass contract ID |
| `NEXT_PUBLIC_API_BASE_URL` | Empty | Future StellarPass API URL |

Set `NEXT_PUBLIC_STELLARPASS_DEMO_MODE=false` only when the contract, SDK, API, and wallet transaction flows are deployed and tested together.

## Frontend Architecture

- `app/`: routes and product screens.
- `lib/demo-data.tsx`: local demo workspace state and mock lifecycle.
- `lib/wallet.tsx`: shared Freighter provider and connection state.
- `lib/stellar.ts`: network-safe Stellar configuration.
- Real transaction helpers should be added only when the deployed contract, API, and SDK are configured; the reviewer build does not submit mock transactions.

## Related Repositories

- [`stellarpass-contracts`](https://github.com/StellarPass/stellarpass-contracts): on-chain community and membership state.
- [`stellarpass-api`](https://github.com/StellarPass/stellarpass-api): indexed communities, events, metadata, and access API.
- [`stellarpass-sdk`](https://github.com/StellarPass/stellarpass-sdk): intended typed integration boundary.
- [`stellarpass-devops`](https://github.com/StellarPass/stellarpass-devops): app hosting and environment deployment guidance.
- [`stellarpass-docs`](https://github.com/StellarPass/stellarpass-docs): architecture and integration reference.

## License

MIT

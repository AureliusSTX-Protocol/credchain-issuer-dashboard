# CredChain Issuer Dashboard

Web app for accredited institutions to issue micro-credentials on Stellar testnet.

## MVP Features
- Wallet connect for issuer admin
- Issue credential form (student address, institution, course, date, hash)
- Submit Soroban invoke transaction
- Basic issuance history table

## Stack
- Next.js (App Router)
- TypeScript
- `@stellar/stellar-sdk`
- Freighter wallet integration

## Run
1. `npm install`
2. Copy `.env.example` to `.env.local`
3. `npm run dev`


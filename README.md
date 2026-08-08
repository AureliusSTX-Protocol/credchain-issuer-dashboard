# StellarPass App

Admin and member dashboard for StellarPass — wallet-native community access control.

## Pages

| Page | Description |
|---|---|
| `/` | Landing page |
| `/dashboard` | Admin dashboard — create communities, view yours |
| `/communities/[id]` | Community detail — grant roles, revoke roles |
| `/lookup` | Member lookup by wallet and community |
| `/verify` | Access verification with indexed/chain modes |

## Development

```bash
npm install
cp .env.example .env.local
# Set NEXT_PUBLIC_STELLAR_CONTRACT_ID and NEXT_PUBLIC_API_BASE_URL
npm run dev
```

## Environment

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_STELLAR_NETWORK` | `testnet` | Network environment |
| `NEXT_PUBLIC_STELLAR_RPC_URL` | `https://soroban-testnet.stellar.org` | Stellar RPC endpoint |
| `NEXT_PUBLIC_STELLAR_CONTRACT_ID` | — | Deployed contract ID |
| `NEXT_PUBLIC_API_BASE_URL` | — | StellarPass API URL |

## Building

```bash
npm run build
# Output: out/ static export
```

## License

MIT

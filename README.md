<div align="center">

# 🎨 water-credits-frontend

### *Angular 21 Web App for the Stellar Water Credits Protocol (SEP-41 + VWBA v2.0)*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Angular](https://img.shields.io/badge/Angular-21-DD0031)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4)](https://tailwindcss.com)
[![Stellar](https://img.shields.io/badge/Stellar-Protocol%2030%20SEP--41-7B2FBE)](https://developers.stellar.org)

**A non-custodial Stellar web application for exploring watershed restoration projects, streaming live IoT telemetry, acquiring SEP-41 Volumetric Water Benefit Credits via Stellar USDC/Soroswap, retiring credits for on-chain certificates, and publicly verifying ESG water stewardship claims.**

</div>

---

## 🌊 Key Features

- **Stellar Native SEP-41 Liquidity Hub (`/marketplace`):** Browse deployed watershed SEP-41 credit tokens (`1 VWBC = 1 m³ = 1,000 L`), inspect contracts on Stellar Expert, swap against **Stellar USDC** via Soroswap/Stellar DEX, or retire credits directly.
- **Public Stewardship Certificate Verifier (`/verify` & `/verify/:id`):** Unauthenticated audit page where any ESG buyer, auditor, or member of the public can enter a certificate UUID or Stellar transaction hash to verify immutable on-chain burn records, VWBA methodologies, and IPFS evidence bundles.
- **Non-Custodial Multi-Wallet Signing:** Supports Freighter, LOBSTR, and xBull via `WalletProviderRegistry` with two-phase XDR signing (`prepare` → wallet sign → `submit`) for credit retirement and governance voting, plus session wallet rehydration on page reload.
- **Live Watershed Telemetry & Mapping:** Leaflet watershed explorer, Chart.js time-series sensor dashboards, Socket.IO real-time sensor streams, and global toast notifications.
- **Role-Based Portals:** Project developers, farmers/watershed stewards, corporate ESG buyers, oracle operators, and protocol council administrators.

---

## 🌐 Live Stellar Testnet Config

Both [src/environments/environment.ts](src/environments/environment.ts) and [src/environments/environment.prod.ts](src/environments/environment.prod.ts) are pre-wired to the live Protocol 30 Stellar Testnet deployment:

- `projectRegistry`: `CBX5IXMOAV535OLJ66QZCCX6KYA2WK4WFA4K67XURQMJP753SRO5Z4YX`
- `mrvOracle`: `CAIK5VBCEZWMAXQNPID75XPBTWKTUMIFD5664I2LRJDCX4QSRFFQLTEP`
- `retirementRegistry`: `CA3RE47ONAU2JBL4YKIEPQCMSXZEETBY2DGRXREGP4B6LHCVQK4CYFN4`
- `governance`: `CDBGDYJT2GHTGDBZEKYU6BL3KXKBEEH7A3ITPBPSYV3KNBZ4TKOJPUHN`

---

## 🛠️ Build, Test & Run

```bash
npm install

# Run local dev server
npm start

# Production build
npm run build -- --configuration production

# Run full Vitest suite (62 files, 523 tests)
npm run test:ci
```

See [ROADMAP.md](ROADMAP.md) for completed milestones and mainnet/pilot launch priorities.

## 📄 License

MIT — see [LICENSE](LICENSE).

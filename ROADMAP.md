# Roadmap

Tracks the current status of `water-credits-frontend` and upcoming milestones for Stellar Testnet MVP → Mainnet & Real-World Watershed Pilot launch.

---

## Current Status — Testnet MVP Live (Protocol 30)

The frontend is built, tested (**62/62 test files, 523/523 tests passing**), production-buildable, and wired to the live **Stellar Testnet (Protocol 30)** v2.0 Soroban contracts.

---

## ✅ Completed

### Foundation & Production Hardening
- [x] Angular 21 standalone components, Tailwind CSS + dark-mode design system, lazy-loaded routes & guards
- [x] Multi-wallet Stellar signing (`WalletProviderRegistry`: Freighter, LOBSTR, xBull) with shared signing-error handling
- [x] Wallet session rehydration on page reload (`AuthEffects.rehydrateSession$`)
- [x] Real-time WebSocket lifecycle wired on login/logout (`WebsocketService` with multicast streams)
- [x] Global `ToastContainerComponent` rendered in `DefaultLayoutComponent`
- [x] PWA authenticated cache purge on logout (`PwaService` + `ngsw-config.json`)
- [x] Production environment (`src/environments/environment.prod.ts`) wired to live Stellar Testnet Protocol 30 contract IDs

### Stellar-Native v2.0 Features
- [x] **Non-custodial retirement flow** aligned with backend `POST /api/v1/credits/retire/prepare` → wallet XDR sign → `POST /api/v1/credits/retire/submit`
- [x] **Public Water Stewardship Certificate Verifier (`/verify` & `/verify/:id`)** backed by unauthenticated `GET /api/v1/credits/certificates/:id/verify` with Stellar Expert & IPFS evidence links
- [x] **Stellar SEP-41 Liquidity Hub (`/marketplace`)** replacing the deprecated custom orderbook with deployed SEP-41 project tokens, Stellar Expert links, Soroswap USDC swap links, and direct retirement actions
- [x] **PDF + QR Stewardship Certificate generator** (`CertificatePdfService`)
- [x] **Oracle operator analytics dashboard**, Leaflet project map, Chart.js sensor dashboards, Farmers Portal, Governance voting, and Admin panel

---

## 📋 Next Milestones (Mainnet & Pilot Readiness)

### v1.0 — SCF Demo & Pilot Watershed Launch
- [ ] **In-app Soroswap USDC quote & swap widget** — embed live Testnet/Mainnet Soroswap quotes directly inside the SEP-41 Liquidity Hub for one-click USDC → VWBC acquisition
- [ ] **SEP-24 Anchor payout integration** — allow farmers & watershed stewards in the Farmers Portal to off-ramp earned Stellar USDC into local currency via SEP-24 anchors
- [ ] **Watershed HydroBASINS analytics view** — display live basin-level retired m³ totals queried from `retirement_registry::basin_total_retired`
- [ ] **Playwright E2E tests** — cover login → SEP-41 acquisition → non-custodial retirement → `/verify/:id` public check
- [ ] **Accessibility audit (WCAG 2.1 AA)** & mobile-responsive polish for field operators
- [ ] **Mainnet deployment config** — switch `environment.prod.ts` to Stellar Public Network after external Soroban security audit and first pilot LOI

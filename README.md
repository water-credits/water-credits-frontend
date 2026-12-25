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

## 📋 Table of Contents

- [Overview](#-overview)
- [Screenshots](#-screenshots)
- [Architecture & Directory Structure](#-architecture--directory-structure)
- [Feature Modules](#-feature-modules)
- [Route Map](#-route-map)
- [State Management (NgRx)](#-state-management-ngrx)
- [WebSocket Integration](#-websocket-integration)
- [Stellar Wallet Integration](#-stellar-wallet-integration)
- [Environment Configuration](#-environment-configuration)
- [Build, Test & Deploy](#-build-test--deploy)
- [Accessibility](#-accessibility)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [Contact & Community](#-contact--community)
- [License](#-license)

---

## 🌊 Overview

- **Stellar Native SEP-41 Liquidity Hub (`/marketplace`):** Browse deployed watershed SEP-41 credit tokens (`1 VWBC = 1 m³ = 1,000 L`), inspect contracts on Stellar Expert, swap against **Stellar USDC** via Soroswap/Stellar DEX, or retire credits directly.
- **Public Stewardship Certificate Verifier (`/verify` & `/verify/:id`):** Unauthenticated audit page where any ESG buyer, auditor, or member of the public can enter a certificate UUID or Stellar transaction hash to verify immutable on-chain burn records, VWBA methodologies, and IPFS evidence bundles.
- **Non-Custodial Multi-Wallet Signing:** Supports Freighter, LOBSTR, and xBull via `WalletProviderRegistry` with two-phase XDR signing (`prepare` → wallet sign → `submit`) for credit retirement and governance voting, plus session wallet rehydration on page reload.
- **Live Watershed Telemetry & Mapping:** Leaflet watershed explorer, Chart.js time-series sensor dashboards, Socket.IO real-time sensor streams, and global toast notifications.
- **Role-Based Portals:** Project developers, farmers/watershed stewards, corporate ESG buyers, oracle operators, and protocol council administrators.

---

## 📸 Screenshots

<table>
  <tr>
    <th width="72%">Desktop Explorer (<code>/explore</code>)</th>
    <th width="28%">Mobile Responsive View</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/explore-desktop.png" alt="Water Credits Explorer — Desktop" /></td>
    <td><img src="docs/screenshots/explore-mobile.png" alt="Water Credits Explorer — Mobile" /></td>
  </tr>
</table>

---

## 🏗️ Architecture & Directory Structure

```
src/app/
├── app.config.ts              # Standalone Angular 21 + NgRx + ServiceWorker config
├── app.routes.ts              # Lazy-loaded routes + AuthGuard, RoleGuard, PendingChangesGuard
├── core/
│   ├── guards/                # auth.guard, role.guard, pending-changes.guard
│   ├── models/                # TypeScript domain models & ApiError
│   ├── services/              # API (Axios), Auth, Wallet (multi-provider), WebSocket,
│   │                          # Retirement, Projects, Sensors, Credits, Governance, Farmers,
│   │                          # Analytics, CertificatePdf, Notification, Pwa
│   ├── store/                 # NgRx slices (auth, projects, sensors, credits, retirement,
│   │                          # marketplace, governance, farmers, admin, analytics, wallet, ui)
│   └── utils/                 # Shared wallet-tx signing error utilities
├── features/
│   ├── auth/                  # Stellar wallet login & registration
│   ├── dashboard/             # Protocol overview widgets & alerts
│   ├── explore/               # Public watershed project browser
│   ├── projects/              # Project list (map + table), detail tabs, 5-step wizard
│   ├── sensors/               # Real-time telemetry charts, device config, CSV export
│   ├── credits/               # Credit portfolio & detail
│   ├── marketplace/           # Stellar SEP-41 Liquidity Hub
│   ├── retirement/            # Non-custodial retirement wizard, PDF cert, public /verify
│   ├── farmers/               # Parcel registration, BMP practices, earnings
│   ├── governance/            # Proposals, voting, execution
│   ├── oracle/                # Oracle operator analytics
│   └── admin/                 # User, oracle, and fee management
└── shared/
    ├── components/            # Header, Sidebar, DataTable, MapView, SensorChart,
    │                          # ToastContainer, WalletConnect, ConfirmDialog, etc.
    ├── directives/            # Tooltip, ClickOutside, CopyToClipboard
    ├── layouts/               # DefaultLayout (with ToastContainer), AuthLayout
    └── pipes/                 # StellarAddressPipe, CreditAmountPipe, DateFormatPipe, etc.
```

---

## 📦 Feature Modules

| Module | Key Capabilities |
|---|---|
| **Dashboard** | Protocol KPIs, Leaflet projects map, recent retirements, credits-over-time chart, live sensor alerts |
| **Projects** | Map + table toggle, methodology/status filters, 5-step registration wizard with `PendingChangesGuard` |
| **Sensors** | Live Socket.IO readings, multi-parameter Chart.js overlays, threshold alerts, CSV export |
| **Credits** | Portfolio holdings by project, on-chain SEP-41 balances, direct retire actions |
| **Liquidity Hub (`/marketplace`)** | Deployed SEP-41 project tokens, Stellar Expert contract links, Soroswap USDC swap links, direct Retire |
| **Retirement & Verifier** | Two-phase non-custodial `prepare` → sign → `submit`, downloadable QR/PDF certificates, public `/verify/:id` |
| **Farmers Portal** | Parcel boundaries, BMP enrollment, earnings tracking |
| **Governance** | Council proposals, two-phase XDR voting, execution |
| **Admin & Oracle** | Oracle health analytics, whitelist management, user roles |

---

## 🗺️ Route Map

### Public Routes (No Auth)
- `/auth/login`, `/auth/register` — Stellar wallet authentication
- `/explore` — Public watershed project browser
- `/verify`, `/verify/:id` — Public Water Stewardship Certificate Verifier

### Authenticated Routes
- `/dashboard`, `/projects`, `/projects/new`, `/projects/:id`
- `/sensors`, `/sensors/config`, `/sensors/:projectId`
- `/credits`, `/credits/:id`
- `/marketplace` (Stellar SEP-41 Liquidity Hub)
- `/retirement`, `/retirement/new`, `/retirement/:id/certificate`
- `/farmers/*` (`RoleGuard`: `farmer`)
- `/governance`, `/governance/new`, `/governance/:id`
- `/oracle/analytics` (`RoleGuard`: `oracle`)
- `/admin/*` (`RoleGuard`: `admin`)

---

## 🗃️ State Management (NgRx)

Full NgRx store (`src/app/core/store/`) with `AuthEffects` (session + wallet rehydration, WebSocket lifecycle), `RetirementEffects` (two-phase XDR signing), `GovernanceEffects`, `SensorsEffects`, `CacheInvalidationEffects`, and `LoadingStateSelector`.

---

## 🔌 WebSocket Integration

`WebsocketService` (`src/app/core/services/websocket.service.ts`) connects automatically on login/session rehydration and disconnects on logout, exposing stable multicast `sensorReadings$` and `sensorAlerts$` streams over Socket.IO (`/notifications`).

---

## 👛 Stellar Wallet Integration

`WalletService` delegates to `WalletProviderRegistry` supporting **Freighter**, **LOBSTR**, and **xBull**:
- Persists selected provider in `localStorage` and rehydrates wallet state across page reloads.
- Handles `signChallenge()` for authentication and `signTx()` for non-custodial Soroban XDR signing with user-decline detection (`isUserDeclined()`).

---

## 🔧 Environment Configuration

Both [src/environments/environment.ts](src/environments/environment.ts) and [src/environments/environment.prod.ts](src/environments/environment.prod.ts) are pre-wired to the live Protocol 30 Stellar Testnet deployment:

- `projectRegistry`: `CDFP677Y43UZOPAWTLY5CDR7X44PITJESAAIQRV3MUH3C4HPIRODWQ6I`
- `mrvOracle`: `CDY2Q4I27MHWWN4754KILYKTEJWKIVOOZPIYLOX6KFFVWQJP722BFTEX`
- `retirementRegistry`: `CDDQB2KQ5DH455FNLIR3BK35A244JDK5DWO2RQCNU5H5Q4PJDSCXP2GO`
- `governance`: `CAOLTCDKPCTZCIHCHGVOPPFKL3KBBIOTSYVWZTOYRAYCSXKPSOJZXO63`

---

## 🚢 Build, Test & Deploy

```bash
npm install

# Local development server
npm start

# Production build (bundle-budget enforced)
npm run build -- --configuration production

# Full Vitest suite (62 files, 523 tests)
npm run test:ci

# ESLint & Prettier checks
npm run lint
npm run format:check
```

Docker deployment is supported via `Dockerfile` + `nginx.conf` (SPA fallback, gzip, security headers).

---

## ♿ Accessibility

Targets **WCAG 2.1 AA**: keyboard navigation, focus-visible rings, `aria-live` regions on toasts (`ToastContainerComponent`) and real-time updates, and `prefers-reduced-motion` support.

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## 🗺️ Roadmap

See [ROADMAP.md](ROADMAP.md) for completed milestones and mainnet/pilot launch priorities.

---

## 💬 Contact & Community

| Channel | Link |
|---|---|
| **GitHub Issues** | [water-credits-frontend/issues](https://github.com/water-credits/water-credits-frontend/issues) |
| **Telegram** | [@Escelit](https://t.me/Escelit) |
| **Email** | [ogazipromise81@gmail.com](mailto:ogazipromise81@gmail.com) |

---

## 📄 License

MIT — see [LICENSE](LICENSE).

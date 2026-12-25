export const environment = {
  production: false,
  name: 'development',

  // Backend API & WebSocket
  apiUrl: 'http://localhost:3001/api/v1',
  wsUrl: 'http://localhost:3001',

  // Stellar Testnet (Protocol 30)
  stellarNetwork: 'testnet',
  sorobanRpcUrl: 'https://soroban-testnet.stellar.org',

  // Live deployed v2.0 Soroban contracts (Stellar Testnet)
  contracts: {
    projectRegistry: 'CDFP677Y43UZOPAWTLY5CDR7X44PITJESAAIQRV3MUH3C4HPIRODWQ6I',
    mrvOracle: 'CDY2Q4I27MHWWN4754KILYKTEJWKIVOOZPIYLOX6KFFVWQJP722BFTEX',
    retirementRegistry: 'CDDQB2KQ5DH455FNLIR3BK35A244JDK5DWO2RQCNU5H5Q4PJDSCXP2GO',
    governance: 'CAOLTCDKPCTZCIHCHGVOPPFKL3KBBIOTSYVWZTOYRAYCSXKPSOJZXO63',
  },

  // Leaflet map defaults (East Africa / Global watersheds)
  map: {
    tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
    defaultZoom: 5,
    defaultCenter: [0, 36] as [number, number],
  },

  features: {
    marketplace: true,
    farmersPortal: true,
    governance: true,
  },

  pagination: {
    defaultPageSize: 20,
    pageSizeOptions: [10, 20, 50, 100],
  },
};

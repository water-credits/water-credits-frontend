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
    projectRegistry: 'CBX5IXMOAV535OLJ66QZCCX6KYA2WK4WFA4K67XURQMJP753SRO5Z4YX',
    mrvOracle: 'CAIK5VBCEZWMAXQNPID75XPBTWKTUMIFD5664I2LRJDCX4QSRFFQLTEP',
    retirementRegistry: 'CA3RE47ONAU2JBL4YKIEPQCMSXZEETBY2DGRXREGP4B6LHCVQK4CYFN4',
    governance: 'CDBGDYJT2GHTGDBZEKYU6BL3KXKBEEH7A3ITPBPSYV3KNBZ4TKOJPUHN',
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

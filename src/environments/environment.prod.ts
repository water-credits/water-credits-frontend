export const environment = {
  production: true,
  name: 'production',

  apiUrl: '/api/v1',
  wsUrl: '',

  // Stellar Testnet MVP (Protocol 30) — swap to 'public' + mainnet RPC for mainnet launch
  stellarNetwork: 'testnet',
  sorobanRpcUrl: 'https://soroban-testnet.stellar.org',

  contracts: {
    projectRegistry: 'CDFP677Y43UZOPAWTLY5CDR7X44PITJESAAIQRV3MUH3C4HPIRODWQ6I',
    mrvOracle: 'CDY2Q4I27MHWWN4754KILYKTEJWKIVOOZPIYLOX6KFFVWQJP722BFTEX',
    retirementRegistry: 'CDDQB2KQ5DH455FNLIR3BK35A244JDK5DWO2RQCNU5H5Q4PJDSCXP2GO',
    governance: 'CAOLTCDKPCTZCIHCHGVOPPFKL3KBBIOTSYVWZTOYRAYCSXKPSOJZXO63',
  },

  map: {
    tileUrl:
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community',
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

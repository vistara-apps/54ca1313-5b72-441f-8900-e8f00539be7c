// Base network configuration
export const BASE_CHAIN_ID = 8453;
export const BASE_RPC_URL = 'https://mainnet.base.org';

// Contract addresses on Base
export const CONTRACTS = {
  USDC: '0x833589fcd6edb6e08f4c7c24d99757b593cd4562',
  AAVE_LENDING_POOL: '0xA238Dd80C259a72e81d7e4664a9801593F98d1c5',
  AAVE_DATA_PROVIDER: '0x2d8A3C5677189723C4cB8873CfC9C8976FDF38Ac',
} as const;

// Aave pool configurations
export const AAVE_POOLS = [
  {
    name: 'USDC Pool',
    address: CONTRACTS.USDC,
    symbol: 'aUSDC',
    decimals: 6,
  },
] as const;

// App configuration
export const APP_CONFIG = {
  name: 'YieldHarbor',
  description: 'Effortlessly grow your USDC. Deposit to Aave on Base with a single click.',
  version: '1.0.0',
  subscription: {
    free: {
      name: 'Free',
      price: 0,
      features: ['Basic deposits', 'Yield tracking', 'Transaction history'],
    },
    premium: {
      name: 'Premium',
      price: 5,
      features: ['Automated rebalancing', 'Advanced analytics', 'Priority support'],
    },
  },
} as const;

// Theme configurations
export const THEMES = {
  default: {
    name: 'YieldHarbor',
    description: 'Professional finance theme with gold accents',
  },
  celo: {
    name: 'Celo',
    description: 'Black background with yellow accents',
  },
  solana: {
    name: 'Solana',
    description: 'Purple gradient with magenta accents',
  },
  base: {
    name: 'Base',
    description: 'Dark blue with Base blue accents',
  },
  coinbase: {
    name: 'Coinbase',
    description: 'Navy background with Coinbase blue',
  },
} as const;

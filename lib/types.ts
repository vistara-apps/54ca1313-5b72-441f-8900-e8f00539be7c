export interface User {
  walletAddress: string;
  subscriptionStatus: 'free' | 'premium';
  creationDate: string;
}

export interface Deposit {
  depositId: string;
  userWalletAddress: string;
  amount: string;
  timestamp: string;
  aavePool: string;
}

export interface Transaction {
  transactionHash: string;
  userWalletAddress: string;
  type: 'deposit' | 'rebalance' | 'withdraw';
  timestamp: string;
  gasUsed: string;
  fee: string;
}

export interface AavePool {
  address: string;
  name: string;
  apy: number;
  totalLiquidity: string;
  utilizationRate: number;
}

export interface YieldData {
  date: string;
  value: number;
  apy: number;
}

export type Theme = 'default' | 'celo' | 'solana' | 'base' | 'coinbase';

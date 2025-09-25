'use client';

import { useEffect } from 'react';
import { FrameContainer } from './components/FrameContainer';
import { WalletConnection } from './components/WalletConnection';
import { DepositInterface } from './components/DepositInterface';
import { TransactionHistory } from './components/TransactionHistory';
import { YieldChart } from './components/YieldChart';
import { useAccount } from 'wagmi';

export default function HomePage() {
  const { isConnected } = useAccount();

  useEffect(() => {
    // Set frame ready for MiniKit
    if (typeof window !== 'undefined') {
      // MiniKit frame ready signal
      window.parent?.postMessage({ type: 'frame_ready' }, '*');
    }
  }, []);

  return (
    <FrameContainer>
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold gradient-text">YieldHarbor</h1>
        <p className="text-muted">
          Effortlessly grow your USDC. Deposit to Aave on Base with a single click.
        </p>
      </div>

      {/* Wallet Connection */}
      <WalletConnection />

      {/* Main Content */}
      {isConnected ? (
        <div className="space-y-6">
          {/* Yield Chart */}
          <YieldChart 
            variant="line" 
            data={[]} // Will use mock data
          />

          {/* Deposit Interface */}
          <DepositInterface />

          {/* Transaction History */}
          <TransactionHistory />

          {/* Features Info */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold text-fg mb-4">Why YieldHarbor?</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-medium text-fg">One-Click Deposits</p>
                  <p className="text-sm text-muted">
                    Seamlessly deposit USDC into Aave vaults with a single transaction
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-medium text-fg">Automated Rebalancing</p>
                  <p className="text-sm text-muted">
                    Automatically optimize your yield across different Aave pools
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                <div>
                  <p className="font-medium text-fg">Gas Optimized</p>
                  <p className="text-sm text-muted">
                    Bundled transactions minimize your costs on Base network
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-card p-6 rounded-xl text-center">
          <h2 className="text-xl font-semibold mb-2 text-fg">Welcome to YieldHarbor</h2>
          <p className="text-muted mb-4">
            Start earning yield on your USDC with automated Aave deposits on Base
          </p>
          <div className="grid grid-cols-1 gap-4 text-left">
            <div className="bg-surface/50 p-4 rounded-lg">
              <h4 className="font-medium text-fg mb-1">🚀 One-Click Deposits</h4>
              <p className="text-sm text-muted">
                Deposit USDC into Aave vaults with a single click
              </p>
            </div>
            <div className="bg-surface/50 p-4 rounded-lg">
              <h4 className="font-medium text-fg mb-1">🔄 Auto Rebalancing</h4>
              <p className="text-sm text-muted">
                Automatically optimize yield across pools
              </p>
            </div>
            <div className="bg-surface/50 p-4 rounded-lg">
              <h4 className="font-medium text-fg mb-1">📊 Yield Tracking</h4>
              <p className="text-sm text-muted">
                Monitor your earnings with detailed analytics
              </p>
            </div>
          </div>
        </div>
      )}
    </FrameContainer>
  );
}

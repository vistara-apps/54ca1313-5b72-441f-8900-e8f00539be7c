'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Address } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';

export function WalletConnection() {
  const { isConnected } = useAccount();

  if (!isConnected) {
    return (
      <div className="glass-card p-6 rounded-xl text-center">
        <h2 className="text-xl font-semibold mb-4 text-fg">Connect Your Wallet</h2>
        <p className="text-muted mb-6">
          Connect your Base wallet to start earning yield on your USDC
        </p>
        <Wallet>
          <ConnectWallet>
            <div className="btn-primary">
              Connect Wallet
            </div>
          </ConnectWallet>
        </Wallet>
      </div>
    );
  }

  return (
    <div className="glass-card p-4 rounded-xl">
      <div className="flex items-center gap-3">
        <Avatar className="w-10 h-10" />
        <div className="flex-1 min-w-0">
          <Name className="font-medium text-fg" />
          <Address className="text-sm text-muted" />
        </div>
        <Wallet>
          <ConnectWallet>
            <div className="text-sm text-accent hover:text-accent/80 cursor-pointer">
              Disconnect
            </div>
          </ConnectWallet>
        </Wallet>
      </div>
    </div>
  );
}

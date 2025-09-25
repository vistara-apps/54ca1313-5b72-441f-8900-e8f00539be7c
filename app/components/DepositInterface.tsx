'use client';

import { useState } from 'react';
import { ActionButton } from './ActionButton';
import { StatCard } from './StatCard';
import { DollarSign, TrendingUp, Shield } from 'lucide-react';

export function DepositInterface() {
  const [amount, setAmount] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);

  // Mock data - in real app, fetch from Aave API
  const mockData = {
    usdcBalance: '1,250.00',
    currentAPY: '4.25',
    totalDeposited: '5,680.50',
    totalEarned: '241.30'
  };

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    setIsDepositing(true);
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsDepositing(false);
    setAmount('');
    
    // In real app: interact with Aave contracts
    console.log('Depositing', amount, 'USDC to Aave');
  };

  const handleMaxClick = () => {
    setAmount(mockData.usdcBalance.replace(',', ''));
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          variant="apy"
          title="Current APY"
          value={`${mockData.currentAPY}%`}
          subtitle="Aave USDC Pool"
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <StatCard
          variant="earned"
          title="Total Earned"
          value={`$${mockData.totalEarned}`}
          subtitle="All time"
          icon={<DollarSign className="w-5 h-5" />}
        />
      </div>

      {/* Deposit Form */}
      <div className="glass-card p-6 rounded-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-fg">Deposit USDC</h3>
          <div className="flex items-center gap-2 text-sm text-muted">
            <Shield className="w-4 h-4" />
            <span>Secured by Aave</span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-muted">Amount</label>
              <span className="text-sm text-muted">
                Balance: ${mockData.usdcBalance} USDC
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="input-field w-full pr-16"
                min="0"
                step="0.01"
              />
              <button
                onClick={handleMaxClick}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-accent hover:text-accent/80 text-sm font-medium"
              >
                MAX
              </button>
            </div>
          </div>

          {amount && parseFloat(amount) > 0 && (
            <div className="bg-surface/50 rounded-lg p-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Estimated yearly earnings:</span>
                <span className="text-accent font-medium">
                  ${(parseFloat(amount) * 0.0425).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Monthly earnings:</span>
                <span className="text-fg">
                  ${(parseFloat(amount) * 0.0425 / 12).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <ActionButton
            variant={!amount || parseFloat(amount) <= 0 ? 'disabled' : 'primary'}
            onClick={handleDeposit}
            loading={isDepositing}
            disabled={!amount || parseFloat(amount) <= 0}
          >
            {isDepositing ? 'Depositing...' : 'Deposit to Aave'}
          </ActionButton>
        </div>
      </div>

      {/* Current Position */}
      {parseFloat(mockData.totalDeposited) > 0 && (
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-fg mb-4">Your Position</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted">Total Deposited</span>
              <span className="text-fg font-medium">${mockData.totalDeposited} USDC</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Current Value</span>
              <span className="text-accent font-medium">
                ${(parseFloat(mockData.totalDeposited.replace(',', '')) + parseFloat(mockData.totalEarned)).toFixed(2)} USDC
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Total Earned</span>
              <span className="text-green-400 font-medium">+${mockData.totalEarned} USDC</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

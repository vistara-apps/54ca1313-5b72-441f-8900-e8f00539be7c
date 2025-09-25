'use client';

import { ReactNode } from 'react';
import { ArrowDownCircle, RefreshCw } from 'lucide-react';

interface TransactionListItemProps {
  variant?: 'deposit' | 'rebalance';
  amount: string;
  timestamp: string;
  hash: string;
  status?: 'pending' | 'confirmed' | 'failed';
}

export function TransactionListItem({ 
  variant = 'deposit', 
  amount, 
  timestamp, 
  hash,
  status = 'confirmed'
}: TransactionListItemProps) {
  const icons = {
    deposit: <ArrowDownCircle className="w-5 h-5 text-accent" />,
    rebalance: <RefreshCw className="w-5 h-5 text-primary" />
  };

  const statusColors = {
    pending: 'text-yellow-500',
    confirmed: 'text-green-500',
    failed: 'text-red-500'
  };

  return (
    <div className="glass-card p-4 rounded-lg hover:bg-opacity-80 transition-all duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icons[variant]}
          <div>
            <p className="font-medium text-fg capitalize">{variant}</p>
            <p className="text-sm text-muted">{timestamp}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-semibold text-fg">{amount} USDC</p>
          <p className={`text-xs capitalize ${statusColors[status]}`}>{status}</p>
        </div>
      </div>
      <div className="mt-2 pt-2 border-t border-border">
        <p className="text-xs text-muted font-mono">
          {hash.slice(0, 10)}...{hash.slice(-8)}
        </p>
      </div>
    </div>
  );
}

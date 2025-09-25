'use client';

import { TransactionListItem } from './TransactionListItem';

export function TransactionHistory() {
  // Mock transaction data
  const transactions = [
    {
      variant: 'deposit' as const,
      amount: '1,000.00',
      timestamp: '2 hours ago',
      hash: '0x1234567890abcdef1234567890abcdef12345678',
      status: 'confirmed' as const
    },
    {
      variant: 'rebalance' as const,
      amount: '5,680.50',
      timestamp: '1 day ago',
      hash: '0xabcdef1234567890abcdef1234567890abcdef12',
      status: 'confirmed' as const
    },
    {
      variant: 'deposit' as const,
      amount: '500.00',
      timestamp: '3 days ago',
      hash: '0x567890abcdef1234567890abcdef1234567890ab',
      status: 'confirmed' as const
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-fg">Recent Transactions</h3>
      {transactions.length > 0 ? (
        <div className="space-y-3">
          {transactions.map((tx, index) => (
            <TransactionListItem
              key={index}
              variant={tx.variant}
              amount={tx.amount}
              timestamp={tx.timestamp}
              hash={tx.hash}
              status={tx.status}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-6 rounded-xl text-center">
          <p className="text-muted">No transactions yet</p>
          <p className="text-sm text-muted mt-1">
            Your deposits and rebalances will appear here
          </p>
        </div>
      )}
    </div>
  );
}

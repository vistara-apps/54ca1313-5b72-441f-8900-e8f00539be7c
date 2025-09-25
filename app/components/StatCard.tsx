'use client';

import { ReactNode } from 'react';

interface StatCardProps {
  variant?: 'apy' | 'earned';
  title: string;
  value: string;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
}

export function StatCard({ 
  variant = 'apy', 
  title, 
  value, 
  subtitle, 
  icon,
  className = '' 
}: StatCardProps) {
  const variantClasses = {
    apy: 'border-accent/20 bg-accent/5',
    earned: 'border-primary/20 bg-primary/5'
  };

  return (
    <div className={`metric-card ${variantClasses[variant]} ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-muted">{title}</h3>
        {icon && <div className="text-accent">{icon}</div>}
      </div>
      <div className="space-y-1">
        <p className="text-2xl font-bold text-fg">{value}</p>
        {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      </div>
    </div>
  );
}

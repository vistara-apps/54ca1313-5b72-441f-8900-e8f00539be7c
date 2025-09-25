'use client';

import { useState } from 'react';

interface YieldChartProps {
  variant?: 'line' | 'bar';
  data: Array<{ date: string; value: number; apy: number }>;
  className?: string;
}

export function YieldChart({ variant = 'line', data, className = '' }: YieldChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  // Mock data for demonstration
  const mockData = [
    { date: '2024-01-01', value: 1000, apy: 4.2 },
    { date: '2024-01-02', value: 1001.15, apy: 4.3 },
    { date: '2024-01-03', value: 1002.31, apy: 4.1 },
    { date: '2024-01-04', value: 1003.48, apy: 4.4 },
    { date: '2024-01-05', value: 1004.66, apy: 4.2 },
  ];

  const chartData = data.length > 0 ? data : mockData;
  const maxValue = Math.max(...chartData.map(d => d.value));
  const minValue = Math.min(...chartData.map(d => d.value));
  const range = maxValue - minValue;

  return (
    <div className={`metric-card ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-fg">Yield Performance</h3>
        <div className="flex gap-1 bg-surface rounded-lg p-1">
          {(['7d', '30d', '90d'] as const).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 text-sm rounded-md transition-colors duration-200 ${
                selectedPeriod === period
                  ? 'bg-accent text-bg font-medium'
                  : 'text-muted hover:text-fg'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="h-32 relative">
        {variant === 'line' ? (
          <svg className="w-full h-full" viewBox="0 0 300 100">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgb(255, 215, 0)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="rgb(255, 215, 0)" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="300"
                y2={y}
                stroke="rgb(51, 65, 85)"
                strokeWidth="0.5"
                opacity="0.3"
              />
            ))}
            
            {/* Chart line */}
            <polyline
              fill="none"
              stroke="rgb(255, 215, 0)"
              strokeWidth="2"
              points={chartData.map((d, i) => {
                const x = (i / (chartData.length - 1)) * 300;
                const y = 100 - ((d.value - minValue) / range) * 100;
                return `${x},${y}`;
              }).join(' ')}
            />
            
            {/* Fill area */}
            <polygon
              fill="url(#gradient)"
              points={`0,100 ${chartData.map((d, i) => {
                const x = (i / (chartData.length - 1)) * 300;
                const y = 100 - ((d.value - minValue) / range) * 100;
                return `${x},${y}`;
              }).join(' ')} 300,100`}
            />
          </svg>
        ) : (
          <div className="flex items-end justify-between h-full gap-1">
            {chartData.map((d, i) => {
              const height = ((d.value - minValue) / range) * 100;
              return (
                <div
                  key={i}
                  className="bg-accent rounded-t flex-1 transition-all duration-300 hover:bg-opacity-80"
                  style={{ height: `${height}%` }}
                  title={`${d.date}: $${d.value.toFixed(2)} (${d.apy}% APY)`}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="flex justify-between text-xs text-muted mt-2">
        <span>${minValue.toFixed(2)}</span>
        <span>${maxValue.toFixed(2)}</span>
      </div>
    </div>
  );
}

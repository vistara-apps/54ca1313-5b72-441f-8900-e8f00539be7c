'use client';

import { useState } from 'react';
import { FrameContainer } from '../components/FrameContainer';
import { ActionButton } from '../components/ActionButton';
import { StatCard } from '../components/StatCard';
import { useTheme } from '../components/ThemeProvider';
import { TrendingUp, DollarSign } from 'lucide-react';

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(theme);

  const themes = [
    { id: 'default', name: 'YieldHarbor (Default)', description: 'Professional finance theme with gold accents' },
    { id: 'celo', name: 'Celo', description: 'Black background with yellow accents' },
    { id: 'solana', name: 'Solana', description: 'Purple gradient with magenta accents' },
    { id: 'base', name: 'Base', description: 'Dark blue with Base blue accents' },
    { id: 'coinbase', name: 'Coinbase', description: 'Navy background with Coinbase blue' },
  ] as const;

  const applyTheme = (themeId: typeof themes[number]['id']) => {
    setSelectedTheme(themeId);
    setTheme(themeId);
    
    // Update URL without reload
    const url = new URL(window.location.href);
    url.searchParams.set('theme', themeId);
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <FrameContainer>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-fg mb-2">Theme Preview</h1>
          <p className="text-muted">Choose your preferred theme for YieldHarbor</p>
        </div>

        {/* Theme Selector */}
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-fg mb-4">Available Themes</h3>
          <div className="grid gap-3">
            {themes.map((themeOption) => (
              <button
                key={themeOption.id}
                onClick={() => applyTheme(themeOption.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  selectedTheme === themeOption.id
                    ? 'border-accent bg-accent/10'
                    : 'border-border bg-surface/50 hover:border-accent/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-fg">{themeOption.name}</h4>
                    <p className="text-sm text-muted">{themeOption.description}</p>
                  </div>
                  {selectedTheme === themeOption.id && (
                    <div className="w-3 h-3 bg-accent rounded-full" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Preview Components */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-fg">Component Preview</h3>
          
          {/* Stats Preview */}
          <div className="grid grid-cols-2 gap-4">
            <StatCard
              variant="apy"
              title="Current APY"
              value="4.25%"
              subtitle="Aave USDC Pool"
              icon={<TrendingUp className="w-5 h-5" />}
            />
            <StatCard
              variant="earned"
              title="Total Earned"
              value="$241.30"
              subtitle="All time"
              icon={<DollarSign className="w-5 h-5" />}
            />
          </div>

          {/* Button Preview */}
          <div className="space-y-3">
            <ActionButton variant="primary">
              Primary Button
            </ActionButton>
            <ActionButton variant="secondary">
              Secondary Button
            </ActionButton>
          </div>

          {/* Card Preview */}
          <div className="glass-card p-6 rounded-xl">
            <h4 className="text-lg font-semibold text-fg mb-2">Sample Card</h4>
            <p className="text-muted mb-4">
              This is how cards look in the selected theme. The glass effect and borders
              adapt to each theme's color palette.
            </p>
            <div className="bg-surface/50 p-3 rounded-lg">
              <p className="text-sm text-fg">Nested surface element</p>
            </div>
          </div>
        </div>

        {/* Back to App */}
        <ActionButton 
          variant="secondary"
          onClick={() => window.location.href = '/'}
        >
          Back to YieldHarbor
        </ActionButton>
      </div>
    </FrameContainer>
  );
}

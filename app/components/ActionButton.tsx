'use client';

import { ReactNode } from 'react';
import { Loader2 } from 'lucide-react';

interface ActionButtonProps {
  variant?: 'primary' | 'secondary' | 'disabled';
  children: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function ActionButton({ 
  variant = 'primary', 
  children, 
  onClick, 
  loading = false,
  disabled = false,
  className = '' 
}: ActionButtonProps) {
  const baseClasses = 'w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'btn-primary hover:scale-105 active:scale-95',
    secondary: 'btn-secondary hover:bg-opacity-80',
    disabled: 'bg-muted text-muted cursor-not-allowed opacity-50'
  };

  const isDisabled = disabled || loading || variant === 'disabled';

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={isDisabled}
    >
      {loading && <Loader2 className="w-5 h-5 animate-spin" />}
      {children}
    </button>
  );
}

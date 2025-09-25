'use client';

import { ReactNode } from 'react';

interface FrameContainerProps {
  children: ReactNode;
  className?: string;
}

export function FrameContainer({ children, className = '' }: FrameContainerProps) {
  return (
    <div className={`px-4 py-6 w-full max-w-screen-sm mx-auto ${className}`}>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}

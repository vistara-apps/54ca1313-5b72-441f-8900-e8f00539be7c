import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'YieldHarbor - Effortlessly grow your USDC',
  description: 'Deposit to Aave on Base with a single click. Automated yield optimization for your USDC.',
  keywords: ['DeFi', 'Aave', 'Base', 'USDC', 'Yield', 'Crypto'],
  authors: [{ name: 'YieldHarbor Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#ffd700',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            <div className="min-h-screen bg-bg text-fg">
              {children}
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}

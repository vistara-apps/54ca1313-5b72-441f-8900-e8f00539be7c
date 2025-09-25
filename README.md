# YieldHarbor - Base Mini App

Effortlessly grow your USDC. Deposit to Aave on Base with a single click.

## Features

- **One-Click Deposits**: Seamlessly deposit USDC into Aave vaults with a single transaction
- **Automated Rebalancing**: Automatically optimize your yield across different Aave pools
- **Yield Tracking**: Monitor your earnings with detailed analytics and charts
- **Gas Optimized**: Bundled transactions minimize your costs on Base network
- **Multi-Theme Support**: Choose from 5 different themes including Celo, Solana, Base, and Coinbase

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **React**: React 19 (required for OnchainKit compatibility)
- **Blockchain**: OnchainKit for Base network integration
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout the application

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Theme Support

YieldHarbor supports multiple themes that can be switched via URL parameter:

- `?theme=default` - YieldHarbor theme (professional finance with gold accents)
- `?theme=celo` - Celo theme (black background with yellow accents)
- `?theme=solana` - Solana theme (purple gradient with magenta accents)
- `?theme=base` - Base theme (dark blue with Base blue accents)
- `?theme=coinbase` - Coinbase theme (navy background with Coinbase blue)

Visit `/theme-preview` to see all themes in action.

## Architecture

### Components

- **FrameContainer**: Main layout wrapper for Base Mini App
- **ActionButton**: Primary/secondary button variants with loading states
- **StatCard**: Display APY and earnings metrics
- **TransactionListItem**: Show deposit and rebalance history
- **YieldChart**: Visualize yield performance over time
- **WalletConnection**: OnchainKit wallet integration

### Data Model

- **User**: Wallet address, subscription status, creation date
- **Deposit**: Amount, timestamp, Aave pool information
- **Transaction**: Hash, type, gas usage, fees

### Smart Contract Integration

- **USDC Contract**: Token approvals and balance checks
- **Aave V3**: Deposit, withdraw, and pool data queries
- **Base Network**: Optimized for low gas costs

## Deployment

This app is optimized for deployment on Base Mini Apps platform:

1. **Build the application**:
   ```bash
   npm run build
   ```

2. **Deploy to your preferred platform**:
   - Vercel (recommended)
   - Netlify
   - Base Mini Apps hosting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For support and questions:
- Create an issue on GitHub
- Join our Discord community
- Email: support@yieldharbor.app

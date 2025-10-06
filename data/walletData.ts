export interface WalletOption {
  id: string;
  name: string;
  icon: string;
  description: string;
  status: 'available' | 'unavailable' | 'coming-soon';
  type: 'crypto' | 'gaming';
  networks?: string[];
}

export interface ConnectedWallet {
  id: string;
  name: string;
  icon: string;
  address: string;
  balance: string;
  network: string;
  type: 'crypto' | 'gaming';
  lastActivity?: string;
}

export interface GameAccount {
  id: string;
  platform: string;
  username: string;
  icon: string;
  status: 'connected' | 'disconnected';
  gamesSupported: string[];
  totalItems: number;
  estimatedValue: string;
}

export const walletOptions: WalletOption[] = [
  {
    id: 'metamask',
    name: 'MetaMask',
    icon: '🦊',
    description: 'Connect using browser extension',
    status: 'available',
    type: 'crypto',
    networks: ['Ethereum', 'Polygon', 'BSC']
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    icon: '🔗',
    description: 'Connect using mobile wallet',
    status: 'available',
    type: 'crypto',
    networks: ['Ethereum', 'Polygon', 'Arbitrum']
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    icon: '🔵',
    description: 'Connect using Coinbase',
    status: 'available',
    type: 'crypto',
    networks: ['Ethereum', 'Base', 'Polygon']
  },
  {
    id: 'phantom',
    name: 'Phantom',
    icon: '👻',
    description: 'Solana wallet support',
    status: 'coming-soon',
    type: 'crypto',
    networks: ['Solana']
  },
  {
    id: 'trust',
    name: 'Trust Wallet',
    icon: '🛡️',
    description: 'Multi-chain mobile wallet',
    status: 'available',
    type: 'crypto',
    networks: ['Ethereum', 'BSC', 'Polygon', 'Avalanche']
  }
];

export const gameAccounts: GameAccount[] = [
  {
    id: 'steam',
    platform: 'Steam',
    username: 'GameMaster_Pro',
    icon: '🎮',
    status: 'connected',
    gamesSupported: ['CS2', 'Dota 2', 'TF2', 'Rust'],
    totalItems: 247,
    estimatedValue: '$1,250.00'
  },
  {
    id: 'epic',
    platform: 'Epic Games',
    username: 'GameMaster_Pro_Epic',
    icon: '⚡',
    status: 'connected',
    gamesSupported: ['Fortnite', 'Rocket League'],
    totalItems: 89,
    estimatedValue: '$420.00'
  },
  {
    id: 'riot',
    platform: 'Riot Games',
    username: 'GameMaster#1337',
    icon: '🔥',
    status: 'disconnected',
    gamesSupported: ['Valorant', 'League of Legends', 'TFT'],
    totalItems: 0,
    estimatedValue: '$0.00'
  },
  {
    id: 'blizzard',
    platform: 'Battle.net',
    username: 'GameMaster#1337',
    icon: '❄️',
    status: 'connected',
    gamesSupported: ['Overwatch 2', 'Diablo IV', 'Hearthstone'],
    totalItems: 156,
    estimatedValue: '$780.00'
  }
];

// Mock wallet addresses for demo purposes
export const mockWalletAddresses = {
  metamask: '0x742d35Cc6634C0532925a3b8C17FDED1234567890',
  walletconnect: '0x8765432109876543210987654321098765432109',
  coinbase: '0xABCDEF1234567890ABCDEF1234567890ABCDEF12',
  trust: '0x1111222233334444555566667777888899990000',
  phantom: 'So11111111111111111111111111111111111111112'
};

// Mock balance data
export const mockBalances = [
  { symbol: 'ETH', amount: 2.3487, usdValue: 5420.32 },
  { symbol: 'MATIC', amount: 1250.67, usdValue: 892.15 },
  { symbol: 'BNB', amount: 4.89, usdValue: 1456.78 },
  { symbol: 'LTRY', amount: 15000, usdValue: 750.00 }
];

export const supportedNetworks = [
  { id: 'ethereum', name: 'Ethereum', icon: '⟠', color: 'bg-blue-500' },
  { id: 'polygon', name: 'Polygon', icon: '⬟', color: 'bg-purple-500' },
  { id: 'bsc', name: 'BSC', icon: '●', color: 'bg-yellow-500' },
  { id: 'arbitrum', name: 'Arbitrum', icon: '◆', color: 'bg-cyan-500' },
  { id: 'base', name: 'Base', icon: '◉', color: 'bg-blue-600' },
  { id: 'avalanche', name: 'Avalanche', icon: '▲', color: 'bg-red-500' },
  { id: 'solana', name: 'Solana', icon: '◐', color: 'bg-gradient-to-r from-purple-500 to-cyan-500' }
];
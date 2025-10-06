export interface TradeOrder {
  id: string;
  itemId: string;
  itemName: string;
  itemImage: string;
  game: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
  type: 'buy' | 'sell';
  price: number;
  currency: 'LTRY' | 'ETH' | 'USD';
  quantity: number;
  seller: string;
  buyer?: string;
  status: 'active' | 'completed' | 'cancelled';
  timestamp: string;
}

export interface GameItem {
  id: string;
  name: string;
  image: string;
  game: string;
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
  type: 'Skin' | 'NFT' | 'Item';
  subType: 'Weapon' | 'Character' | 'Emote' | 'Vehicle' | 'Collectible' | 'Avatar' | 'Badge' | 'Card';
  floorPrice: number;
  lastSale: number;
  volume24h: number;
  owners: number;
  listed: number;
  description?: string;
}

// Item Type Categories
export const itemCategories = {
  'NFT': {
    label: 'NFTs',
    description: 'Unique digital collectibles and assets',
    icon: '🎨',
    color: 'from-purple-500 to-pink-600'
  },
  'Skin': {
    label: 'Skins',
    description: 'Cosmetic appearances for characters and items',
    icon: '✨',
    color: 'from-blue-500 to-cyan-600'
  },
  'Item': {
    label: 'Items',
    description: 'Functional in-game items and equipment',
    icon: '⚔️',
    color: 'from-orange-500 to-red-600'
  }
};

export const mockGameItems: GameItem[] = [
  {
    id: '1',
    name: 'Dragon Slayer Sword',
    image: 'https://images.unsplash.com/photo-1662826313639-3af23c600795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzd29yZCUyMHdlYXBvbnxlbnwxfHx8fDE3NTY0MTUzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Mythic Realms',
    rarity: 'Legendary',
    type: 'Item',
    subType: 'Weapon',
    floorPrice: 125.50,
    lastSale: 135.00,
    volume24h: 2340.75,
    owners: 89,
    listed: 12,
    description: 'A legendary sword forged from ancient dragon scales'
  },
  {
    id: '2',
    name: 'Cyber Punk Jacket',
    image: 'https://images.unsplash.com/photo-1567449899307-e711e1bf9851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBmdXR1cmlzdGljfGVufDF8fHx8MTc1NjMwMDE2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Neon City',
    rarity: 'Epic',
    type: 'Skin',
    subType: 'Character',
    floorPrice: 45.25,
    lastSale: 48.00,
    volume24h: 890.30,
    owners: 234,
    listed: 28,
    description: 'Futuristic jacket with LED lighting effects'
  },
  {
    id: '3',
    name: 'Golden Phoenix NFT',
    image: 'https://images.unsplash.com/photo-1492037766660-2a56f9eb3fcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwbmZ0JTIwY29sbGVjdGlibGV8ZW58MXx8fHwxNzU2NDE1MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Sky Warriors',
    rarity: 'Mythic',
    type: 'NFT',
    subType: 'Collectible',
    floorPrice: 340.75,
    lastSale: 350.00,
    volume24h: 1205.60,
    owners: 45,
    listed: 3,
    description: 'Exclusive NFT featuring a majestic golden phoenix'
  },
  {
    id: '4',
    name: 'Pixel Art Character',
    image: 'https://images.unsplash.com/photo-1666153184660-a09d73e5b755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXhlbCUyMGFydCUyMGNoYXJhY3RlcnxlbnwxfHx8fDE3NTYzMzM0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Meta Verse',
    rarity: 'Rare',
    type: 'Skin',
    subType: 'Emote',
    floorPrice: 15.80,
    lastSale: 18.50,
    volume24h: 445.20,
    owners: 567,
    listed: 89,
    description: 'Animated pixel art character emote'
  },
  {
    id: '5',
    name: 'Cyber Armor Suit',
    image: 'https://images.unsplash.com/photo-1735720518631-60257e2fde92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBhcm1vciUyMGZhbnRhc3l8ZW58MXx8fHwxNzU2NDE1MzA1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Ice Kingdoms',
    rarity: 'Epic',
    type: 'NFT',
    subType: 'Avatar',
    floorPrice: 78.90,
    lastSale: 82.00,
    volume24h: 1134.45,
    owners: 156,
    listed: 22,
    description: 'Limited edition cyber armor suit NFT'
  },
  {
    id: '6',
    name: 'Future Spaceship',
    image: 'https://images.unsplash.com/photo-1644772715611-0d1f77c10e36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHNoaXAlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc1NjQxNTMyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Neon City',
    rarity: 'Epic',
    type: 'Item',
    subType: 'Vehicle',
    floorPrice: 89.99,
    lastSale: 95.00,
    volume24h: 756.20,
    owners: 78,
    listed: 15,
    description: 'High-tech spaceship with quantum propulsion'
  },
  {
    id: '7',
    name: 'Crystal Power Gem',
    image: 'https://images.unsplash.com/photo-1741642823666-be2358972252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwY3J5c3RhbCUyMGdlbXxlbnwxfHx8fDE3NTY0MTUzMjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Mythic Realms',
    rarity: 'Legendary',
    type: 'Skin',
    subType: 'Character',
    floorPrice: 156.75,
    lastSale: 160.00,
    volume24h: 1890.45,
    owners: 34,
    listed: 7,
    description: 'Mystical crystal with ancient powers'
  },
  {
    id: '8',
    name: 'Abstract Digital Art',
    image: 'https://images.unsplash.com/photo-1633743252577-ccb68cbdb6ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzU2MzA1OTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Meta Verse',
    rarity: 'Mythic',
    type: 'NFT',
    subType: 'Card',
    floorPrice: 499.99,
    lastSale: 520.00,
    volume24h: 3245.80,
    owners: 12,
    listed: 2,
    description: 'First edition abstract digital art card'
  },
  {
    id: '9',
    name: 'Gaming Controller Elite',
    image: 'https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb250cm9sbGVyJTIwZXNwb3J0c3xlbnwxfHx8fDE3NTY0MTUzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Sky Warriors',
    rarity: 'Rare',
    type: 'Item',
    subType: 'Badge',
    floorPrice: 25.50,
    lastSale: 28.00,
    volume24h: 320.15,
    owners: 445,
    listed: 67,
    description: 'Elite gaming controller for champions'
  },
  {
    id: '10',
    name: 'VR Gaming Helmet',
    image: 'https://images.unsplash.com/photo-1725826474121-6005426455d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBoZWxtZXQlMjB2aXNvcnxlbnwxfHx8fDE3NTY0MTUzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Meta Verse',
    rarity: 'Epic',
    type: 'Item',
    subType: 'Character',
    floorPrice: 67.30,
    lastSale: 72.00,
    volume24h: 543.85,
    owners: 189,
    listed: 31,
    description: 'Advanced VR gaming helmet with neural interface'
  }
];

export const mockTradeOrders: TradeOrder[] = [
  {
    id: '1',
    itemId: '1',
    itemName: 'Dragon Slayer Sword',
    itemImage: 'https://images.unsplash.com/photo-1662826313639-3af23c600795?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzd29yZCUyMHdlYXBvbnxlbnwxfHx8fDE3NTY0MTUzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Mythic Realms',
    rarity: 'Legendary',
    type: 'sell',
    price: 125.50,
    currency: 'LTRY',
    quantity: 1,
    seller: 'CryptoGamer23',
    status: 'active',
    timestamp: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    itemId: '2',
    itemName: 'Cyber Punk Jacket',
    itemImage: 'https://images.unsplash.com/photo-1567449899307-e711e1bf9851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBmdXR1cmlzdGljfGVufDF8fHx8MTc1NjMwMDE2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Neon City',
    rarity: 'Epic',
    type: 'buy',
    price: 44.00,
    currency: 'ETH',
    quantity: 2,
    seller: 'NFTHunter',
    status: 'active',
    timestamp: '2024-01-15T09:15:00Z'
  },
  {
    id: '3',
    itemId: '3',
    itemName: 'Golden Phoenix NFT',
    itemImage: 'https://images.unsplash.com/photo-1492037766660-2a56f9eb3fcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYXJ0JTIwbmZ0JTIwY29sbGVjdGlibGV8ZW58MXx8fHwxNzU2NDE1MzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Sky Warriors',
    rarity: 'Mythic',
    type: 'sell',
    price: 340.75,
    currency: 'USD',
    quantity: 1,
    seller: 'LegendaryTrader',
    status: 'active',
    timestamp: '2024-01-15T08:45:00Z'
  },
  {
    id: '4',
    itemId: '4',
    itemName: 'Pixel Art Character',
    itemImage: 'https://images.unsplash.com/photo-1666153184660-a09d73e5b755?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXhlbCUyMGFydCUyMGNoYXJhY3RlcnxlbnwxfHx8fDE3NTY0MTUzMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    game: 'Meta Verse',
    rarity: 'Rare',
    type: 'sell',
    price: 15.80,
    currency: 'LTRY',
    quantity: 5,
    seller: 'EmoteCollector',
    status: 'completed',
    timestamp: '2024-01-14T16:20:00Z'
  }
];

export const mockRecentTrades = [
  { itemName: 'Dragon Slayer Sword', price: 135.00, currency: 'LTRY', time: '2 min ago' },
  { itemName: 'Cyber Punk Jacket', price: 48.00, currency: 'ETH', time: '5 min ago' },
  { itemName: 'Cyber Armor Suit', price: 82.00, currency: 'USD', time: '12 min ago' },
  { itemName: 'Pixel Art Character', price: 18.50, currency: 'LTRY', time: '18 min ago' },
  { itemName: 'Golden Phoenix NFT', price: 350.00, currency: 'USD', time: '25 min ago' }
];
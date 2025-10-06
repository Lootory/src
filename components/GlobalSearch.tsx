import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Filter, 
  X, 
  Clock, 
  Users, 
  DollarSign,
  Gamepad2,
  ShoppingBag,
  Coins,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TrendingGame {
  id: string;
  name: string;
  image: string;
  totalVolume: number;
  volumeChange: number;
  activeTraders: number;
  itemsVolume: number;
  skinsVolume: number;
  nftsVolume: number;
  currencyVolume: number;
  category: string;
  trending: 'up' | 'down' | 'stable';
}

interface SearchResult {
  id: string;
  type: 'game' | 'item' | 'user' | 'currency';
  title: string;
  subtitle?: string;
  image?: string;
  price?: string;
  category?: string;
}

const trendingGames: TrendingGame[] = [
  {
    id: '1',
    name: 'Counter-Strike 2',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBzaG9vdGVyfGVufDF8fHx8MTc1NjI0OTI3MHww&ixlib=rb-4.1.0&q=80&w=1080',
    totalVolume: 2456789,
    volumeChange: 12.5,
    activeTraders: 45823,
    itemsVolume: 890234,
    skinsVolume: 1234567,
    nftsVolume: 123456,
    currencyVolume: 208532,
    category: 'FPS',
    trending: 'up'
  },
  {
    id: '2',
    name: 'Dota 2',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    totalVolume: 1987654,
    volumeChange: 8.3,
    activeTraders: 38291,
    itemsVolume: 567890,
    skinsVolume: 234567,
    nftsVolume: 890123,
    currencyVolume: 295074,
    category: 'MOBA',
    trending: 'up'
  },
  {
    id: '3',
    name: 'Fortnite',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    totalVolume: 1756432,
    volumeChange: -3.2,
    activeTraders: 52109,
    itemsVolume: 456789,
    skinsVolume: 789123,
    nftsVolume: 345678,
    currencyVolume: 164842,
    category: 'Battle Royale',
    trending: 'down'
  },
  {
    id: '4',
    name: 'Apex Legends',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    totalVolume: 1432198,
    volumeChange: 15.7,
    activeTraders: 29847,
    itemsVolume: 321456,
    skinsVolume: 654321,
    nftsVolume: 234567,
    currencyVolume: 221854,
    category: 'Battle Royale',
    trending: 'up'
  },
  {
    id: '5',
    name: 'World of Warcraft',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    totalVolume: 1298765,
    volumeChange: 5.4,
    activeTraders: 19523,
    itemsVolume: 567890,
    skinsVolume: 123456,
    nftsVolume: 456789,
    currencyVolume: 150630,
    category: 'MMORPG',
    trending: 'up'
  },
  {
    id: '6',
    name: 'Valorant',
    image: 'https://images.unsplash.com/photo-1596902852634-fb9df5e4ce89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    totalVolume: 1156789,
    volumeChange: 9.8,
    activeTraders: 34567,
    itemsVolume: 234567,
    skinsVolume: 678901,
    nftsVolume: 123456,
    currencyVolume: 119865,
    category: 'FPS',
    trending: 'up'
  }
];

const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    type: 'item',
    title: 'AK-47 Redline',
    subtitle: 'Counter-Strike 2',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    price: '$45.20',
    category: 'Weapon Skin'
  },
  {
    id: '2',
    type: 'game',
    title: 'Counter-Strike 2',
    subtitle: 'FPS Game',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Game'
  },
  {
    id: '3',
    type: 'user',
    title: 'ProGamer2024',
    subtitle: '4.9 rating • 1,234 trades',
    category: 'Trader'
  },
  {
    id: '4',
    type: 'currency',
    title: 'CS2 Keys',
    subtitle: 'Counter-Strike 2',
    price: '$2.45',
    category: 'Game Currency'
  }
];

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'items' | 'games' | 'users' | 'currencies'>('all');

  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsSearching(true);
      // Simulate search delay
      const timeoutId = setTimeout(() => {
        const filtered = mockSearchResults.filter(result =>
          result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          result.subtitle?.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setSearchResults(filtered);
        setIsSearching(false);
      }, 300);

      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery]);

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `$${(volume / 1000000).toFixed(1)}M`;
    } else if (volume >= 1000) {
      return `$${(volume / 1000).toFixed(1)}K`;
    }
    return `$${volume.toFixed(0)}`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toLocaleString();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'item':
        return <ShoppingBag className="w-4 h-4" />;
      case 'game':
        return <Gamepad2 className="w-4 h-4" />;
      case 'user':
        return <Users className="w-4 h-4" />;
      case 'currency':
        return <Coins className="w-4 h-4" />;
      default:
        return <Search className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'item':
        return 'bg-blue-500/10 text-blue-600 border-blue-200';
      case 'game':
        return 'bg-purple-500/10 text-purple-600 border-purple-200';
      case 'user':
        return 'bg-green-500/10 text-green-600 border-green-200';
      case 'currency':
        return 'bg-orange-500/10 text-orange-600 border-orange-200';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-200';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] p-0">
        <div className="flex flex-col h-full">
          {/* Search Header */}
          <DialogHeader className="p-6 pb-4 border-b">
            <DialogTitle className="sr-only">Global Search</DialogTitle>
            <DialogDescription className="sr-only">
              Search for items, games, users, and currencies across the LOOTORY platform
            </DialogDescription>
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search items, games, users, currencies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4"
                  autoFocus
                />
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex items-center space-x-2 mt-4">
              {['all', 'items', 'games', 'users', 'currencies'].map((filter) => (
                <Button
                  key={filter}
                  variant={selectedFilter === filter ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedFilter(filter as any)}
                  className="capitalize"
                >
                  {filter}
                </Button>
              ))}
            </div>
          </DialogHeader>

          {/* Content */}
          <div className="flex-1 overflow-auto p-6">
            {searchQuery.length === 0 ? (
              /* Trending Games Section */
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-semibold">Trending Games</h3>
                    <Badge variant="secondary" className="text-xs">
                      By Volume
                    </Badge>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Last 24h
                  </Badge>
                </div>
                
                <div className="grid gap-4">
                  {trendingGames.map((game, index) => (
                    <Card key={game.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="relative">
                              <ImageWithFallback
                                src={game.image}
                                alt={game.name}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div className="absolute -top-1 -left-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                                {index + 1}
                              </div>
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <h4 className="font-semibold">{game.name}</h4>
                                <Badge variant="outline" className="text-xs">
                                  {game.category}
                                </Badge>
                                {game.trending === 'up' ? (
                                  <TrendingUp className="w-4 h-4 text-green-600" />
                                ) : game.trending === 'down' ? (
                                  <TrendingDown className="w-4 h-4 text-red-600" />
                                ) : null}
                              </div>
                              
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <DollarSign className="w-3 h-3" />
                                  <span>{formatVolume(game.totalVolume)}</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Users className="w-3 h-3" />
                                  <span>{formatNumber(game.activeTraders)}</span>
                                </div>
                                <div className={`flex items-center space-x-1 ${
                                  game.volumeChange >= 0 ? 'text-green-600' : 'text-red-600'
                                }`}>
                                  {game.volumeChange >= 0 ? (
                                    <TrendingUp className="w-3 h-3" />
                                  ) : (
                                    <TrendingDown className="w-3 h-3" />
                                  )}
                                  <span>{Math.abs(game.volumeChange)}%</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Volume Breakdown */}
                          <div className="flex flex-col items-end space-y-1">
                            <div className="text-right">
                              <div className="font-semibold text-sm">
                                {formatVolume(game.totalVolume)}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                Total Volume
                              </div>
                            </div>
                            
                            <div className="flex space-x-2 text-xs">
                              <div className="flex items-center space-x-1">
                                <ShoppingBag className="w-3 h-3 text-blue-600" />
                                <span>{formatVolume(game.itemsVolume)}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <ImageIcon className="w-3 h-3 text-purple-600" />
                                <span>{formatVolume(game.skinsVolume)}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Sparkles className="w-3 h-3 text-yellow-600" />
                                <span>{formatVolume(game.nftsVolume)}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Coins className="w-3 h-3 text-orange-600" />
                                <span>{formatVolume(game.currencyVolume)}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Volume Legend */}
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-3">Volume Breakdown Legend</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <ShoppingBag className="w-4 h-4 text-blue-600" />
                        <span>Items Trading</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ImageIcon className="w-4 h-4 text-purple-600" />
                        <span>Skins Trading</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Sparkles className="w-4 h-4 text-yellow-600" />
                        <span>NFTs Trading</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Coins className="w-4 h-4 text-orange-600" />
                        <span>Currency Trading</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              /* Search Results */
              <div className="space-y-4">
                {isSearching ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : searchResults.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">
                        Search Results ({searchResults.length})
                      </h3>
                    </div>
                    
                    <div className="space-y-3">
                      {searchResults.map((result) => (
                        <Card key={result.id} className="hover:shadow-md transition-shadow cursor-pointer">
                          <CardContent className="p-4">
                            <div className="flex items-center space-x-4">
                              {result.image && (
                                <ImageWithFallback
                                  src={result.image}
                                  alt={result.title}
                                  className="w-12 h-12 rounded-lg object-cover"
                                />
                              )}
                              
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <h4 className="font-medium">{result.title}</h4>
                                  <Badge 
                                    variant="outline" 
                                    className={`text-xs ${getTypeColor(result.type)}`}
                                  >
                                    <div className="flex items-center space-x-1">
                                      {getTypeIcon(result.type)}
                                      <span className="capitalize">{result.type}</span>
                                    </div>
                                  </Badge>
                                </div>
                                
                                {result.subtitle && (
                                  <p className="text-sm text-muted-foreground">
                                    {result.subtitle}
                                  </p>
                                )}
                              </div>
                              
                              {result.price && (
                                <div className="text-right">
                                  <div className="font-semibold text-primary">
                                    {result.price}
                                  </div>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <Search className="w-12 h-12 text-muted-foreground/50 mb-4" />
                    <h3 className="font-medium mb-2">No results found</h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your search terms or filters
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
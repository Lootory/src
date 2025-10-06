import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Search, Filter, TrendingUp, TrendingDown, Clock, Users, ShoppingCart, Sparkles, Image as ImageIcon, Swords, DollarSign, Percent, CheckCircle, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockGameItems, mockTradeOrders, mockRecentTrades, itemCategories } from '../data/itemsTradingData';
import { formatCurrency, formatLargeNumber, convertCurrency } from '../utils/currencyUtils';
import { toast } from 'sonner@2.0.3';

type Currency = 'USD' | 'EUR' | 'BTC' | 'ETH' | 'LTRY';

interface TradeOrder {
  id: string;
  itemName: string;
  game: string;
  itemImage: string;
  type: 'buy' | 'sell';
  price: number;
  quantity: number;
  currency: string;
  status: 'active' | 'completed' | 'cancelled';
  timestamp: string;
  usedLTRY: boolean;
  commission: number;
  total: number;
}

interface ItemsTradingProps {
  selectedCurrency: Currency;
}

export function ItemsTrading({ selectedCurrency }: ItemsTradingProps) {
  const [selectedGame, setSelectedGame] = useState('all');
  const [selectedRarity, setSelectedRarity] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('volume');
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [tradeAmount, setTradeAmount] = useState('');
  const [useLTRY, setUseLTRY] = useState(false);
  const [userOrders, setUserOrders] = useState<TradeOrder[]>([]);


  const getRarityColor = (rarity: string) => {
    const colors = {
      'Common': 'bg-gray-500',
      'Uncommon': 'bg-green-500',
      'Rare': 'bg-blue-500',
      'Epic': 'bg-purple-500',
      'Legendary': 'bg-orange-500',
      'Mythic': 'bg-red-500'
    };
    return colors[rarity as keyof typeof colors] || 'bg-gray-500';
  };

  // Mock price chart data
  const generatePriceHistory = (basePrice: number) => {
    const history = [];
    const days = 30;
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      // Generate realistic price fluctuations
      const variation = (Math.random() - 0.5) * 0.2; // ±10% variation
      const price = basePrice * (1 + variation * (i / days));
      const convertedPrice = convertCurrency(price, 'USD', selectedCurrency);
      
      history.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        price: selectedCurrency === 'BTC' || selectedCurrency === 'ETH' 
          ? parseFloat(convertedPrice.toFixed(6))
          : parseFloat(convertedPrice.toFixed(2))
      });
    }
    return history;
  };

  const handleTradeClick = (item: any) => {
    setSelectedItem(item);
    setIsTradeModalOpen(true);
    setTradeAmount('');
    setUseLTRY(false);
  };

  const calculateCommission = (amount: number) => {
    const baseCommission = amount * 0.05; // 5% base commission
    return useLTRY ? baseCommission * 0.5 : baseCommission; // 50% reduction with LTRY
  };

  const calculateTotal = () => {
    const amount = parseFloat(tradeAmount) || 0;
    const commission = calculateCommission(amount);
    return tradeType === 'buy' ? amount + commission : amount - commission;
  };

  const formatTradeAmount = (amount: number) => {
    if (selectedCurrency === 'LTRY') {
      return `${amount.toFixed(2)} LTRY`;
    }
    return formatCurrency(amount, 'USD'); // Trade amounts are input in USD equivalent
  };

  const createOrder = () => {
    if (!selectedItem || !tradeAmount || parseFloat(tradeAmount) <= 0) return;

    const amount = parseFloat(tradeAmount);
    const commission = calculateCommission(amount);
    const total = calculateTotal();

    const newOrder: TradeOrder = {
      id: `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      itemName: selectedItem.name,
      game: selectedItem.game,
      itemImage: selectedItem.image,
      type: tradeType,
      price: amount,
      quantity: 1,
      currency: selectedCurrency,
      status: 'active',
      timestamp: new Date().toISOString(),
      usedLTRY: useLTRY,
      commission: commission,
      total: total
    };

    setUserOrders(prevOrders => [newOrder, ...prevOrders]);
    
    // Show success toast
    toast.success(
      `${tradeType === 'buy' ? 'Buy' : 'Sell'} order placed successfully!`,
      {
        description: `${selectedItem.name} - ${formatTradeAmount(amount)}`,
        icon: <CheckCircle className="w-4 h-4" />,
      }
    );

    // Reset form and close modal
    setTradeAmount('');
    setUseLTRY(false);
    setIsTradeModalOpen(false);
  };

  const cancelOrder = (orderId: string) => {
    setUserOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId 
          ? { ...order, status: 'cancelled' as const }
          : order
      )
    );
    
    toast.success("Order cancelled successfully", {
      description: "Your order has been removed from the order book",
    });
  };

  const filteredItems = mockGameItems.filter(item => {
    const matchesGame = selectedGame === 'all' || item.game === selectedGame;
    const matchesRarity = selectedRarity === 'all' || item.rarity === selectedRarity;
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.game.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGame && matchesRarity && matchesType && matchesSearch;
  });

  // Get counts for each category
  const getCategoryCount = (type: string) => {
    return mockGameItems.filter(item => type === 'all' || item.type === type).length;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-600 bg-clip-text text-transparent">
            Items Trading
          </h1>
          <p className="text-muted-foreground">Trade game skins, NFTs, and items with LTRY benefits</p>
        </div>

      </div>

      {/* Item Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* All Items Card */}
        <Card 
          className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
            selectedType === 'all' 
              ? 'ring-2 ring-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20' 
              : 'hover:shadow-md'
          }`}
          onClick={() => setSelectedType('all')}
        >
          <CardContent className="p-4 text-center">
            <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-gray-500 to-gray-600 rounded-lg flex items-center justify-center text-white text-2xl">
              🌟
            </div>
            <h3 className="font-semibold mb-1">All Items</h3>
            <p className="text-sm text-muted-foreground mb-2">Browse everything</p>
            <Badge variant="secondary">{getCategoryCount('all')} items</Badge>
          </CardContent>
        </Card>

        {/* Dynamic Category Cards */}
        {Object.entries(itemCategories).map(([key, category]) => (
          <Card 
            key={key}
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedType === key 
                ? 'ring-2 ring-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20' 
                : 'hover:shadow-md'
            }`}
            onClick={() => setSelectedType(key)}
          >
            <CardContent className="p-4 text-center">
              <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center text-white text-2xl`}>
                {category.icon}
              </div>
              <h3 className="font-semibold mb-1">{category.label}</h3>
              <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
              <Badge variant="secondary">{getCategoryCount(key)} items</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="text-2xl font-bold">{formatLargeNumber(45678, selectedCurrency)}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
            <p className="text-sm text-green-600 mt-1">+12.5%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Orders</p>
                <p className="text-2xl font-bold">1,234</p>
              </div>
              <Clock className="w-8 h-8 text-blue-500" />
            </div>
            <p className="text-sm text-blue-600 mt-1">+5.2%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Items</p>
                <p className="text-2xl font-bold">8,567</p>
              </div>
              <Users className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-sm text-purple-600 mt-1">+8.1%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Price</p>
                <p className="text-2xl font-bold">{formatCurrency(89.45, selectedCurrency)}</p>
              </div>
              <TrendingDown className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-sm text-red-600 mt-1">-2.3%</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="marketplace" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="orders">Order Book</TabsTrigger>
          <TabsTrigger value="history">Trade History</TabsTrigger>
          <TabsTrigger value="recent">Recent Trades</TabsTrigger>
        </TabsList>

        <TabsContent value="marketplace" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={selectedGame} onValueChange={setSelectedGame}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Game" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Games</SelectItem>
                    <SelectItem value="Mythic Realms">Mythic Realms</SelectItem>
                    <SelectItem value="Neon City">Neon City</SelectItem>
                    <SelectItem value="Sky Warriors">Sky Warriors</SelectItem>
                    <SelectItem value="Meta Verse">Meta Verse</SelectItem>
                    <SelectItem value="Ice Kingdoms">Ice Kingdoms</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedRarity} onValueChange={setSelectedRarity}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Rarity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rarities</SelectItem>
                    <SelectItem value="Common">Common</SelectItem>
                    <SelectItem value="Uncommon">Uncommon</SelectItem>
                    <SelectItem value="Rare">Rare</SelectItem>
                    <SelectItem value="Epic">Epic</SelectItem>
                    <SelectItem value="Legendary">Legendary</SelectItem>
                    <SelectItem value="Mythic">Mythic</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="volume">Volume</SelectItem>
                    <SelectItem value="price-low">Price: Low</SelectItem>
                    <SelectItem value="price-high">Price: High</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className="group hover:shadow-lg transition-all duration-200 cursor-pointer border-2 hover:border-purple-200">
                <CardContent className="p-4">
                  <div className="aspect-square mb-3 relative overflow-hidden rounded-lg">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <Badge className={`absolute top-2 right-2 ${getRarityColor(item.rarity)} text-white border-0`}>
                      {item.rarity}
                    </Badge>
                    <div className="absolute top-2 left-2">
                      <Badge 
                        variant="secondary" 
                        className={`bg-gradient-to-r ${itemCategories[item.type as keyof typeof itemCategories]?.color} text-white border-0 text-xs`}
                      >
                        {itemCategories[item.type as keyof typeof itemCategories]?.icon} {item.type}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-semibold truncate">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.game}</p>
                      {item.description && (
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
                      )}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-muted-foreground">Floor Price</p>
                        <p className="font-bold">{formatCurrency(item.floorPrice, selectedCurrency)}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.subType}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                      <div className="text-center">
                        <p>Volume 24h</p>
                        <p className="font-medium">{formatLargeNumber(item.volume24h, selectedCurrency)}</p>
                      </div>
                      <div className="text-center">
                        <p>Listed</p>
                        <p className="font-medium">{item.listed}/{item.owners}</p>
                      </div>
                    </div>
                    <Button 
                      className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700" 
                      size="sm"
                      onClick={() => handleTradeClick(item)}
                    >
                      Trade Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="text-muted-foreground">
                  <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No items found</h3>
                  <p>Try adjusting your search criteria or filters</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="orders" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Buy Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-green-600 flex items-center space-x-2">
                  <span>Buy Orders</span>
                  {userOrders.filter(order => order.type === 'buy' && order.status === 'active').length > 0 && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400">
                      {userOrders.filter(order => order.type === 'buy' && order.status === 'active').length} Your Orders
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* User Buy Orders */}
                    {userOrders.filter(order => order.type === 'buy' && order.status === 'active').map((order) => (
                      <TableRow key={order.id} className="bg-gradient-to-r from-green-50/50 to-transparent dark:from-green-950/20">
                        <TableCell className="font-medium">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                              Your Order
                            </Badge>
                            {order.itemName}
                          </div>
                        </TableCell>
                        <TableCell className="text-green-600">{formatCurrency(order.price, selectedCurrency)}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(order.timestamp).toLocaleTimeString()}
                        </TableCell>
                      </TableRow>
                    ))}
                    {/* Mock Buy Orders */}
                    {mockTradeOrders.filter(order => order.type === 'buy').map((order) => (
                      <TableRow key={order.id}>
                         <TableCell className="font-medium">{order.itemName}</TableCell>
                        <TableCell className="text-green-600">{formatCurrency(order.price, selectedCurrency)}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(order.timestamp).toLocaleTimeString()}
                        </TableCell>
                      </TableRow>
                    ))}
                    {/* Empty state for buy orders */}
                    {userOrders.filter(order => order.type === 'buy' && order.status === 'active').length === 0 && 
                     mockTradeOrders.filter(order => order.type === 'buy').length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                          <TrendingUp className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p>No active buy orders</p>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Sell Orders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-red-600 flex items-center space-x-2">
                  <span>Sell Orders</span>
                  {userOrders.filter(order => order.type === 'sell' && order.status === 'active').length > 0 && (
                    <Badge variant="outline" className="bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400">
                      {userOrders.filter(order => order.type === 'sell' && order.status === 'active').length} Your Orders
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {/* User Sell Orders */}
                    {userOrders.filter(order => order.type === 'sell' && order.status === 'active').map((order) => (
                      <TableRow key={order.id} className="bg-gradient-to-r from-red-50/50 to-transparent dark:from-red-950/20">
                        <TableCell className="font-medium">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                              Your Order
                            </Badge>
                            {order.itemName}
                          </div>
                        </TableCell>
                        <TableCell className="text-red-600">{formatCurrency(order.price, selectedCurrency)}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(order.timestamp).toLocaleTimeString()}
                        </TableCell>
                      </TableRow>
                    ))}
                    {/* Mock Sell Orders */}
                    {mockTradeOrders.filter(order => order.type === 'sell').map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.itemName}</TableCell>
                        <TableCell className="text-red-600">{formatCurrency(order.price, selectedCurrency)}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(order.timestamp).toLocaleTimeString()}
                        </TableCell>
                      </TableRow>
                    ))}
                    {/* Empty state for sell orders */}
                    {userOrders.filter(order => order.type === 'sell' && order.status === 'active').length === 0 && 
                     mockTradeOrders.filter(order => order.type === 'sell').length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                          <TrendingDown className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p>No active sell orders</p>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Trade History</CardTitle>
              <p className="text-sm text-muted-foreground">View all your trading activity</p>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {/* User Orders */}
                  {userOrders.map((order) => (
                    <TableRow key={order.id} className="bg-gradient-to-r from-purple-50/30 to-transparent dark:from-purple-950/20">
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <ImageWithFallback
                            src={order.itemImage}
                            alt={order.itemName}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium">{order.itemName}</p>
                            <p className="text-sm text-muted-foreground">{order.game}</p>
                            {order.usedLTRY && (
                              <Badge variant="outline" className="text-xs mt-1 bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400">
                                LTRY Used
                              </Badge>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.type === 'buy' ? 'default' : 'secondary'}>
                          {order.type.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(order.price, selectedCurrency)}</TableCell>
                      <TableCell className="text-sm">
                        <span className={order.usedLTRY ? "text-green-600" : "text-muted-foreground"}>
                          {formatCurrency(order.commission, selectedCurrency)}
                          {order.usedLTRY && (
                            <span className="ml-1 text-xs">(-50%)</span>
                          )}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.status === 'completed' ? 'default' : order.status === 'active' ? 'secondary' : 'destructive'}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        <div className="text-sm">
                          <p>{new Date(order.timestamp).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(order.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {order.status === 'active' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => cancelOrder(order.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                          >
                            <X className="w-4 h-4" />
                            Cancel
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Mock Orders */}
                  {mockTradeOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <ImageWithFallback
                            src={order.itemImage}
                            alt={order.itemName}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium">{order.itemName}</p>
                            <p className="text-sm text-muted-foreground">{order.game}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.type === 'buy' ? 'default' : 'secondary'}>
                          {order.type.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(order.price, selectedCurrency)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatCurrency(order.price * 0.05, selectedCurrency)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={order.status === 'completed' ? 'default' : order.status === 'active' ? 'secondary' : 'destructive'}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(order.timestamp).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {/* No actions for mock orders */}
                      </TableCell>
                    </TableRow>
                  ))}
                  {userOrders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        <div className="text-muted-foreground">
                          <DollarSign className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <h3 className="text-lg font-semibold mb-2">No trades yet</h3>
                          <p>Start trading to see your transaction history here</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Market Trades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockRecentTrades.map((trade, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{trade.itemName}</p>
                      <p className="text-sm text-muted-foreground">{trade.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(trade.price, selectedCurrency)}</p>
                      <p className="text-sm text-muted-foreground">{selectedCurrency}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Trade Modal */}
      <Dialog open={isTradeModalOpen} onOpenChange={setIsTradeModalOpen}>
        <DialogContent className="w-[95vw] max-w-none sm:w-[90vw] md:w-[80vw] lg:w-[70vw] xl:w-[60vw] 2xl:max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Trade {selectedItem?.name}</DialogTitle>
            <DialogDescription>
              Buy or sell this item on the LOOTORY marketplace with optional LTRY benefits.
            </DialogDescription>
          </DialogHeader>
          
          {selectedItem && (
            <div className="space-y-6">
              {/* Item Details */}
              <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 p-4 border rounded-lg">
                <ImageWithFallback
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-20 h-20 sm:w-16 sm:h-16 rounded-lg object-cover"
                />
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="font-semibold">{selectedItem.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedItem.game}</p>
                  <div className="flex items-center justify-center sm:justify-start space-x-2 mt-1">
                    <Badge className={`${getRarityColor(selectedItem.rarity)} text-white border-0 text-xs`}>
                      {selectedItem.rarity}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {selectedItem.subType}
                    </Badge>
                  </div>
                </div>
                <div className="text-center sm:text-right">
                  <p className="text-sm text-muted-foreground">Floor Price</p>
                  <p className="font-bold text-lg">{formatCurrency(selectedItem.floorPrice, selectedCurrency)}</p>
                </div>
              </div>

              {/* Buy/Sell Toggle */}
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Button
                  variant={tradeType === 'buy' ? 'secondary' : 'outline'}
                  onClick={() => setTradeType('buy')}
                  className="flex-1 bg-[rgba(57,218,112,1)]"
                >
                  Buy
                </Button>
                <Button
                  variant={tradeType === 'sell' ? 'default' : 'outline'}
                  onClick={() => setTradeType('sell')}
                  className="flex-1 bg-[rgba(249,28,28,1)]"
                >
                  Sell
                </Button>
              </div>

              {/* Price Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Price History (30 days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-48 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={generatePriceHistory(selectedItem.floorPrice)}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip 
                          formatter={(value) => [formatCurrency(value as number, selectedCurrency), 'Price']}
                          labelStyle={{ color: 'black' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="price" 
                          stroke="#8b5cf6" 
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Trade Amount */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tradeAmount">Amount ({selectedCurrency})</Label>
                  <Input
                    id="tradeAmount"
                    type="number"
                    placeholder="0.00"
                    value={tradeAmount}
                    onChange={(e) => setTradeAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>

                {/* LTRY Token Toggle */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 space-y-3 sm:space-y-0">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <Label htmlFor="ltry-toggle">Use LTRY Token</Label>
                      <Switch
                        id="ltry-toggle"
                        checked={useLTRY}
                        onCheckedChange={setUseLTRY}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Get 50% commission reduction when trading with LTRY tokens
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600 self-end sm:self-auto">
                    <Percent className="w-4 h-4" />
                    <span className="font-semibold">-50%</span>
                  </div>
                </div>

                {/* Trade Summary */}
                {tradeAmount && (
                  <Card>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Amount:</span>
                          <span>{formatTradeAmount(parseFloat(tradeAmount))}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Commission ({useLTRY ? '2.5%' : '5%'}):</span>
                          <span>{formatTradeAmount(calculateCommission(parseFloat(tradeAmount) || 0))}</span>
                        </div>
                        {useLTRY && (
                          <div className="flex justify-between text-green-600">
                            <span>LTRY Savings:</span>
                            <span>-{formatTradeAmount(calculateCommission(parseFloat(tradeAmount) || 0))}</span>
                          </div>
                        )}
                        <Separator />
                        <div className="flex justify-between font-semibold">
                          <span>Total {tradeType === 'buy' ? 'Cost' : 'Receive'}:</span>
                          <span>{formatTradeAmount(calculateTotal())}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Submit Button */}
                <Button 
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700"
                  disabled={!tradeAmount || parseFloat(tradeAmount) <= 0}
                  onClick={createOrder}
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  {tradeType === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
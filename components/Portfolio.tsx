import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Package, 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Clock,
  Star,
  Eye,
  MoreHorizontal,
  Filter,
  ChevronDown,
  ArrowUpDown
} from 'lucide-react';

import { portfolioStats, ownedAssets, tradingHistory, currencies, currencyBalances } from '../data/portfolioData';
import { games, categories } from '../data/marketplaceData';
import { getRarityColor } from '../utils/rarityUtils';

interface PortfolioProps {
  onNavigateToCurrencyTrading?: (currency?: string) => void;
}

export function Portfolio({ onNavigateToCurrencyTrading }: PortfolioProps) {
  const [selectedGame, setSelectedGame] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCurrency, setSelectedCurrency] = useState('all');
  const [historyFilter, setHistoryFilter] = useState('all');
  
  // Currency filters
  const [selectedCurrencyGame, setSelectedCurrencyGame] = useState<string>('all');
  const [selectedCurrencyType, setSelectedCurrencyType] = useState<string>('all');

  const filteredAssets = ownedAssets.filter(asset => {
    const matchesGame = selectedGame === 'all' || asset.game === selectedGame;
    const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
    const matchesCurrency = selectedCurrency === 'all' || asset.currency === selectedCurrency;
    return matchesGame && matchesCategory && matchesCurrency;
  });

  // Filter currencies based on selected filters
  const filteredCurrencies = currencyBalances.filter((balance) => {
    const gameMatch = selectedCurrencyGame === 'all' || (balance.game && balance.game === selectedCurrencyGame);
    const typeMatch = selectedCurrencyType === 'all' || (balance.type && balance.type === selectedCurrencyType);
    return gameMatch && typeMatch;
  });

  // Get unique games and currency types for currency filter options
  const uniqueCurrencyGames = Array.from(new Set(currencyBalances.map(balance => balance.game).filter(Boolean))).sort();
  const uniqueCurrencyTypes = Array.from(new Set(currencyBalances.map(balance => balance.type).filter(Boolean))).sort();

  // Get unique currencies count and breakdown
  const uniqueCurrencies = Array.from(new Set(ownedAssets.map(asset => asset.currency)));
  const currencyCount = uniqueCurrencies.length;
  
  // Get currency breakdown
  const currencyBreakdown = currencies.map(currency => ({
    currency,
    count: ownedAssets.filter(asset => asset.currency === currency).length,
    totalValue: ownedAssets
      .filter(asset => asset.currency === currency)
      .reduce((sum, asset) => sum + asset.currentPrice, 0)
  })).filter(item => item.count > 0);

  return (
    <div className="space-y-6">
      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${portfolioStats.totalValue.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +{portfolioStats.monthlyChange}% this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{portfolioStats.totalItems}</div>
            <p className="text-xs text-muted-foreground">Across {portfolioStats.totalGames} games</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Performer</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-semibold truncate">{portfolioStats.topPerformer}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="w-3 h-3 mr-1" />
              +{portfolioStats.topPerformerGain}%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Currencies</CardTitle>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="h-auto p-1">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <ChevronDown className="h-3 w-3 text-muted-foreground ml-1" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="space-y-3">
                  <h4 className="font-medium">Currency Breakdown</h4>
                  <div className="space-y-2">
                    {currencyBreakdown.map((item) => (
                      <div key={item.currency} className="flex items-center justify-between p-2 rounded-lg hover:bg-accent transition-colors">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className="w-12 justify-center">
                            {item.currency}
                          </Badge>
                          <div>
                            <p className="text-sm font-medium">{item.count} items</p>
                            <p className="text-xs text-muted-foreground">${item.totalValue.toFixed(2)} total</p>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedCurrency(item.currency)}
                          className="text-xs"
                        >
                          Filter
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => setSelectedCurrency('all')}
                  >
                    Show All Currencies
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currencyCount}</div>
            <p className="text-xs text-muted-foreground">Different currencies</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="assets" className="space-y-4">
        <TabsList>
          <TabsTrigger value="assets">My Assets ({filteredAssets.length})</TabsTrigger>
          <TabsTrigger value="currencies">My Currencies ({filteredCurrencies.length})</TabsTrigger>
          <TabsTrigger value="history">Trading History</TabsTrigger>
          <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
        </TabsList>

        <TabsContent value="assets" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  <Select value={selectedGame} onValueChange={setSelectedGame}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Game" />
                    </SelectTrigger>
                    <SelectContent>
                      {games.map(game => (
                        <SelectItem key={game} value={game}>
                          {game === 'all' ? 'All Games' : game}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>
                          {category === 'all' ? 'All Categories' : category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                    <SelectTrigger className="w-36">
                      <SelectValue placeholder="Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Currencies</SelectItem>
                      {currencies.map(currency => (
                        <SelectItem key={currency} value={currency}>
                          {currency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    More Filters
                  </Button>
                  
                  {/* Active Filters */}
                  {(selectedGame !== 'all' || selectedCategory !== 'all' || selectedCurrency !== 'all') && (
                    <div className="flex items-center space-x-2">
                      {selectedGame !== 'all' && (
                        <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedGame('all')}>
                          {selectedGame} ×
                        </Badge>
                      )}
                      {selectedCategory !== 'all' && (
                        <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedCategory('all')}>
                          {selectedCategory} ×
                        </Badge>
                      )}
                      {selectedCurrency !== 'all' && (
                        <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedCurrency('all')}>
                          {selectedCurrency} ×
                        </Badge>
                      )}
                    </div>
                  )}
                </div>

                <Button>
                  List New Item
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Assets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssets.map((asset) => (
              <Card key={asset.id} className="group hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div className="relative">
                    <ImageWithFallback
                      src={asset.image}
                      alt={asset.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-2 left-2 flex gap-2">
                      <div className={`w-3 h-3 rounded-full ${getRarityColor(asset.rarity)}`} />
                      {asset.listed && (
                        <Badge variant="secondary" className="bg-green-500 text-white text-xs">
                          Listed
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 hover:bg-background"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold truncate">{asset.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{asset.game}</span>
                      <span>•</span>
                      <span>{asset.rarity}</span>
                      <span>•</span>
                      <span>{asset.condition}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Current Value</p>
                      <div className="flex items-center space-x-2">
                        <p className="font-semibold">${asset.currentPrice}</p>
                        <Badge variant="outline" className="text-xs">
                          {asset.currency}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Change</p>
                      <div className={`flex items-center text-sm ${
                        asset.change > 0 ? 'text-green-600' : 
                        asset.change < 0 ? 'text-red-600' : 
                        'text-muted-foreground'
                      }`}>
                        {asset.change > 0 && <TrendingUp className="w-3 h-3 mr-1" />}
                        {asset.change < 0 && <TrendingDown className="w-3 h-3 mr-1" />}
                        {asset.change !== 0 ? `${asset.change > 0 ? '+' : ''}${asset.change}%` : 'No change'}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Purchased: {asset.purchaseDate} for ${asset.purchasePrice}
                  </div>

                  <div className="flex space-x-2">
                    {asset.listed ? (
                      <Button variant="outline" size="sm" className="flex-1">
                        Edit Listing
                      </Button>
                    ) : (
                      <Button size="sm" className="flex-1">
                        List for Sale
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="flex-1">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="currencies" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                  <CardTitle>My Currencies</CardTitle>
                  <CardDescription>Your current currency balances across all platforms</CardDescription>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Total Portfolio Value</p>
                  <p className="text-xl font-bold">${portfolioStats.totalValue.toLocaleString()}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Filters */}
              <div className="space-y-3 p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Filters</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Game</Label>
                    <Select value={selectedCurrencyGame} onValueChange={setSelectedCurrencyGame}>
                      <SelectTrigger className="h-8">
                        <SelectValue placeholder="All Games" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Games</SelectItem>
                        {uniqueCurrencyGames.map((game) => (
                          <SelectItem key={game} value={game}>
                            {game}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Currency Type</Label>
                    <Select value={selectedCurrencyType} onValueChange={setSelectedCurrencyType}>
                      <SelectTrigger className="h-8">
                        <SelectValue placeholder="All Types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="crypto">Crypto</SelectItem>
                        <SelectItem value="fiat">Fiat</SelectItem>
                        <SelectItem value="gold">Gold</SelectItem>
                        <SelectItem value="silver">Silver</SelectItem>
                        <SelectItem value="gems">Gems</SelectItem>
                        <SelectItem value="premium">Premium</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {(selectedCurrencyGame !== 'all' || selectedCurrencyType !== 'all') && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedCurrencyGame('all');
                      setSelectedCurrencyType('all');
                    }}
                    className="h-6 px-2 text-xs"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCurrencies.length > 0 ? (
                  filteredCurrencies.map((balance) => (
                  <Card key={balance.currency} className="group hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                            <span className="text-white font-bold text-lg">{balance.icon}</span>
                          </div>
                          <div>
                            <h3 className="font-semibold">{balance.currency}</h3>
                            <p className="text-sm text-muted-foreground">
                              {balance.currency === 'BTC' || balance.currency === 'ETH' ? 'Crypto' : 
                               balance.currency === 'LTRY' ? 'Platform Token' : 'Fiat Currency'}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-muted-foreground">Balance</p>
                          <p className="text-2xl font-bold">
                            {balance.currency === 'BTC' || balance.currency === 'ETH' 
                              ? balance.balance.toFixed(4) 
                              : balance.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                            } {balance.currency}
                          </p>
                        </div>
                        
                        {balance.change24h !== 0 && (
                          <div className={`flex items-center text-sm ${
                            balance.change24h > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {balance.change24h > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                            {balance.change24h > 0 ? '+' : ''}{balance.change24h}% (24h)
                          </div>
                        )}
                      </div>
                      
                      <div className="flex space-x-2 mt-4">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => onNavigateToCurrencyTrading?.(balance.currency)}
                        >
                          Buy
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                          onClick={() => onNavigateToCurrencyTrading?.(balance.currency)}
                        >
                          Sell
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  ))
                ) : (
                  <div className="col-span-full p-12 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                      <DollarSign className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No currencies match your filters</h3>
                    <p className="text-muted-foreground mb-4">Try adjusting your filter criteria to see more currencies</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedCurrencyGame('all');
                        setSelectedCurrencyType('all');
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                  <CardTitle>Trading History</CardTitle>
                  <CardDescription>All your trades including items, NFTs, skins, and currencies</CardDescription>
                </div>
                <Select value={historyFilter} onValueChange={setHistoryFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Trades</SelectItem>
                    <SelectItem value="items">Items & Skins</SelectItem>
                    <SelectItem value="nfts">NFTs</SelectItem>
                    <SelectItem value="currency">Currencies</SelectItem>
                    <SelectItem value="buy">Buy Orders</SelectItem>
                    <SelectItem value="sell">Sell Orders</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {tradingHistory
                  .filter(trade => {
                    if (historyFilter === 'all') return true;
                    if (historyFilter === 'items') return ['Weapon Skins', 'Character Skins', 'Game Currency'].includes(trade.category);
                    if (historyFilter === 'nfts') return trade.category === 'NFTs';
                    if (historyFilter === 'currency') return trade.category === 'Currency';
                    if (historyFilter === 'buy') return trade.type === 'buy';
                    if (historyFilter === 'sell') return trade.type === 'sell';
                    return true;
                  })
                  .map((trade) => (
                  <div key={trade.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        trade.type === 'buy' ? 'bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400' : 
                        trade.type === 'sell' ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400' :
                        'bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400'
                      }`}>
                        {trade.type === 'buy' ? '↓' : trade.type === 'sell' ? '↑' : '⇄'}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="font-semibold">{trade.item}</p>
                          <Badge variant="outline" className="text-xs">
                            {trade.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <span>{trade.game}</span>
                          <span>•</span>
                          <span>{trade.date}</span>
                          <span>•</span>
                          <span>
                            {trade.type === 'buy' ? `from ${trade.seller}` : 
                             trade.type === 'sell' ? `to ${trade.buyer}` :
                             'Currency Exchange'}
                          </span>
                        </div>
                        {trade.exchangeDetails && (
                          <div className="text-xs text-muted-foreground mt-1">
                            Exchanged {trade.exchangeDetails.fromAmount} {trade.exchangeDetails.fromCurrency} → {trade.exchangeDetails.toAmount} {trade.exchangeDetails.toCurrency}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <p className="font-semibold">{trade.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        <Badge variant="outline" className="text-xs">
                          {trade.currency}
                        </Badge>
                      </div>
                      {trade.profit !== 0 && (
                        <p className={`text-sm ${trade.profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {trade.profit > 0 ? '+' : ''}${trade.profit.toFixed(2)} profit
                        </p>
                      )}
                    </div>
                  </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="watchlist" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Watchlist</CardTitle>
              <CardDescription>Items and currencies you're watching</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-12">
              <div className="text-center">
                <Eye className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No items in your watchlist yet</p>
                <p className="text-sm text-muted-foreground mt-2">Add items to track their prices and performance</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
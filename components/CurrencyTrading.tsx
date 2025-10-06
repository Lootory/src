import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, ArrowUpDown, Percent, CheckCircle, Coins } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { 
  mockTradingPairs, 
  mockBuyOrders, 
  mockSellOrders, 
  mockTradeHistory, 
  mockChartData,
  mockPortfolioBalances,
  getChartDataByTimeframe 
} from '../data/currencyTradingData';


interface CurrencyTradingProps {
  initialCurrency?: string;
}

export function CurrencyTrading({ initialCurrency }: CurrencyTradingProps) {
  // Find a trading pair that includes the initial currency, or default to LTRY/USDT
  const getInitialPair = () => {
    if (initialCurrency) {
      const pairWithCurrency = mockTradingPairs.find(pair => 
        pair.baseAsset === initialCurrency || pair.quoteAsset === initialCurrency
      );
      if (pairWithCurrency) {
        return pairWithCurrency.symbol;
      }
    }
    return 'LTRY/USDT';
  };

  const [selectedPair, setSelectedPair] = useState(getInitialPair());
  const [chartTimeframe, setChartTimeframe] = useState('1H');
  const [orderType, setOrderType] = useState('limit');
  const [buySellTab, setBuySellTab] = useState('buy');
  
  // Order form state
  const [orderPrice, setOrderPrice] = useState('');
  const [orderAmount, setOrderAmount] = useState('');
  const [orderTotal, setOrderTotal] = useState('');
  const [useLTRY, setUseLTRY] = useState(false);
  
  // User trades state
  const [userTrades, setUserTrades] = useState<any[]>([]);
  

  
  // Get current chart data based on timeframe and selected pair
  const currentChartData = getChartDataByTimeframe(chartTimeframe, selectedPair);

  const currentPair = mockTradingPairs.find(pair => pair.symbol === selectedPair) || mockTradingPairs[0];



  // Helper functions
  const getPortfolioBalance = (asset: string) => {
    const balance = mockPortfolioBalances.find(b => b.asset === asset);
    return balance ? balance.balance : 0;
  };

  const calculateCommission = (amount: number) => {
    const commissionRate = useLTRY ? 0.025 : 0.05; // 2.5% with LTRY, 5% without
    return amount * commissionRate;
  };

  const calculateTotal = (price: number, amount: number, includeCommission: boolean = true) => {
    const subtotal = price * amount;
    if (!includeCommission) return subtotal;
    const commission = calculateCommission(subtotal);
    return buySellTab === 'buy' ? subtotal + commission : subtotal - commission;
  };

  // Auto-calculate total when price or amount changes
  useEffect(() => {
    const price = parseFloat(orderPrice) || 0;
    const amount = parseFloat(orderAmount) || 0;
    
    if (price > 0 && amount > 0 && !isNaN(price) && !isNaN(amount)) {
      const total = calculateTotal(price, amount);
      setOrderTotal(total.toFixed(4));
    } else {
      setOrderTotal('');
    }
  }, [orderPrice, orderAmount, useLTRY, buySellTab]);

  // Update price when pair changes and reset form
  useEffect(() => {
    setOrderPrice(currentPair.price.toFixed(4));
    setOrderAmount('');
    setOrderTotal('');
  }, [currentPair]);

  // Reset form when switching between buy/sell
  useEffect(() => {
    setOrderAmount('');
    setOrderTotal('');
  }, [buySellTab]);

  // Handle order placement
  const handlePlaceOrder = () => {
    if (!orderPrice || !orderAmount || parseFloat(orderPrice) <= 0 || parseFloat(orderAmount) <= 0) {
      return;
    }

    const price = parseFloat(orderPrice);
    const amount = parseFloat(orderAmount);
    const total = parseFloat(orderTotal);

    // Determine order status based on order type
    let status: 'completed' | 'pending' | 'limit' | 'stop loss';
    if (orderType === 'market') {
      status = 'completed';
    } else if (orderType === 'limit') {
      status = 'limit';
    } else {
      status = 'stop loss';
    }

    const newTrade = {
      id: `trade-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      pair: currentPair.symbol,
      type: buySellTab as 'buy' | 'sell',
      price: price,
      amount: amount,
      total: total,
      time: new Date().toLocaleTimeString('en-US', { hour12: false }),
      status: status,
      usedLTRY: useLTRY,
      orderType: orderType
    };

    // Add to user trades at the beginning of the array
    setUserTrades(prevTrades => [newTrade, ...prevTrades]);

    // Show success notification
    const orderTypeLabel = orderType === 'market' ? 'Market' : orderType === 'limit' ? 'Limit' : 'Stop';
    const statusMessage = status === 'completed' ? 'executed successfully' : 'placed successfully';
    
    toast.success(
      `${orderTypeLabel} ${buySellTab} order ${statusMessage}!`,
      {
        description: `${amount} ${currentPair.baseAsset} at $${price.toFixed(4)}${useLTRY ? ' (with LTRY benefits)' : ''}`,
        icon: <CheckCircle className="w-4 h-4" />,
      }
    );

    // Reset form
    setOrderAmount('');
    setOrderTotal('');
    setUseLTRY(false);
    
    // Keep the current price for convenience
    setOrderPrice(currentPair.price.toFixed(4));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Currency Trading</h1>
          <p className="text-muted-foreground">Trade game currencies with fiat and crypto</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select value={selectedPair} onValueChange={setSelectedPair}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {mockTradingPairs.map((pair) => (
                <SelectItem key={pair.id} value={pair.symbol}>
                  {pair.symbol}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Current Pair Info */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div>
                <h2 className="text-2xl font-bold">{currentPair.symbol}</h2>
                <p className="text-muted-foreground">{currentPair.baseAsset}/{currentPair.quoteAsset}</p>
              </div>
              <div>
                <p className="text-3xl font-bold">${currentPair.price.toFixed(4)}</p>
                <div className="flex items-center space-x-2">
                  {currentPair.change24h >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-sm font-medium ${currentPair.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {currentPair.change24h > 0 ? '+' : ''}{currentPair.change24h.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-sm text-muted-foreground">24h High</p>
                <p className="font-bold">${currentPair.high24h.toFixed(4)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">24h Low</p>
                <p className="font-bold">${currentPair.low24h.toFixed(4)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">24h Volume</p>
                <p className="font-bold">${currentPair.volume24h.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Sidebar with Trading Pairs and Balances */}
        <div className="lg:col-span-1 space-y-6">


          {/* Trading Pairs List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Coins className="w-4 h-4" />
                <span>Markets</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {mockTradingPairs.map((pair) => (
                  <div
                    key={pair.id}
                    className={`p-3 cursor-pointer hover:bg-accent transition-colors ${
                      selectedPair === pair.symbol ? 'bg-accent' : ''
                    }`}
                    onClick={() => setSelectedPair(pair.symbol)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{pair.symbol}</p>
                        <p className="text-sm text-muted-foreground">${pair.price.toFixed(4)}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={pair.change24h >= 0 ? 'default' : 'destructive'}
                          className="text-xs"
                        >
                          {pair.change24h > 0 ? '+' : ''}{pair.change24h.toFixed(2)}%
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Trading Area */}
        <div className="lg:col-span-4 space-y-6">
          {/* Price Chart */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CardTitle>Price Chart</CardTitle>
                  <Badge variant="outline" className="text-sm">
                    {currentPair.symbol}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2">
                  {['1H', '4H', '1D', '1W'].map((timeframe) => (
                    <Button
                      key={timeframe}
                      variant={chartTimeframe === timeframe ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setChartTimeframe(timeframe)}
                      className={`transition-all duration-200 ${
                        chartTimeframe === timeframe 
                          ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                          : 'hover:bg-accent hover:text-accent-foreground'
                      }`}
                    >
                      {timeframe}
                    </Button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>Timeframe: <span className="font-medium text-foreground">{chartTimeframe}</span></span>
                  <span>Data Points: <span className="font-medium text-foreground">{currentChartData.length}</span></span>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      currentPair.change24h >= 0 
                        ? 'bg-gradient-to-r from-green-500 to-green-600' 
                        : 'bg-gradient-to-r from-red-500 to-red-600'
                    }`}></div>
                    <span className="text-muted-foreground">Price Movement</span>
                    <span className={`text-xs font-medium ${
                      currentPair.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {currentPair.change24h > 0 ? '+' : ''}{currentPair.change24h.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={currentChartData} key={`${selectedPair}-${chartTimeframe}`}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="time" 
                    tick={{ fontSize: 12 }}
                    tickLine={{ stroke: '#666' }}
                  />
                  <YAxis 
                    domain={['dataMin - 0.01', 'dataMax + 0.01']} 
                    tick={{ fontSize: 12 }}
                    tickLine={{ stroke: '#666' }}
                    tickFormatter={(value) => `$${value.toFixed(2)}`}
                  />
                  <Tooltip 
                    formatter={(value: number, name: string) => [
                      `${value.toFixed(4)}`,
                      name === 'close' ? `${currentPair.symbol} Close Price` : name
                    ]}
                    labelFormatter={(label) => `${currentPair.symbol} | ${chartTimeframe} - ${label}`}
                    contentStyle={{
                      background: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="close" 
                    stroke={`url(#colorGradient-${selectedPair.replace('/', '-')})`}
                    strokeWidth={3}
                    dot={false}
                    animationDuration={500}
                    animationEasing="ease-in-out"
                  />
                  <defs>
                    <linearGradient id={`colorGradient-${selectedPair.replace('/', '-')}`} x1="0" y1="0" x2="1" y2="0">
                      {currentPair.change24h >= 0 ? (
                        <>
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#059669" />
                        </>
                      ) : (
                        <>
                          <stop offset="0%" stopColor="#ef4444" />
                          <stop offset="100%" stopColor="#dc2626" />
                        </>
                      )}
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Trading Interface and Order Book */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Trading Interface */}
            <Card>
              <CardHeader>
                <CardTitle>Place Order</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Tabs value={buySellTab} onValueChange={setBuySellTab}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="buy" className="text-green-600">Buy</TabsTrigger>
                    <TabsTrigger value="sell" className="text-red-600">Sell</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="buy" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Order Type</label>
                      <Select value={orderType} onValueChange={setOrderType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="limit">Limit Order</SelectItem>
                          <SelectItem value="market">Market Order</SelectItem>
                          <SelectItem value="stop">Stop Order</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Price ({currentPair.quoteAsset})</label>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={orderPrice}
                        onChange={(e) => setOrderPrice(e.target.value)}
                        step="0.0001"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-sm font-medium">Amount ({currentPair.baseAsset})</label>
                        <span className="text-xs text-muted-foreground">
                          Available: {getPortfolioBalance(currentPair.baseAsset).toLocaleString()} {currentPair.baseAsset}
                        </span>
                      </div>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={orderAmount}
                        onChange={(e) => setOrderAmount(e.target.value)}
                        step="0.01"
                      />
                    </div>

                    {/* LTRY Token Toggle */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 space-y-3 sm:space-y-0">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor="ltry-toggle-buy">Use LTRY Token</Label>
                          <Switch
                            id="ltry-toggle-buy"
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

                    {/* Order Summary */}
                    {orderPrice && orderAmount && parseFloat(orderPrice) > 0 && parseFloat(orderAmount) > 0 && (
                      <div className="p-4 border rounded-lg bg-muted/50">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Subtotal:</span>
                            <span>{(parseFloat(orderPrice) * parseFloat(orderAmount)).toFixed(4)} {currentPair.quoteAsset}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Commission ({useLTRY ? '2.5%' : '5%'}):</span>
                            <span>{calculateCommission(parseFloat(orderPrice) * parseFloat(orderAmount)).toFixed(4)} {currentPair.quoteAsset}</span>
                          </div>
                          {useLTRY && (
                            <div className="flex justify-between text-green-600">
                              <span>LTRY Savings:</span>
                              <span>-{(calculateCommission(parseFloat(orderPrice) * parseFloat(orderAmount)) * 0.5).toFixed(4)} {currentPair.quoteAsset}</span>
                            </div>
                          )}
                          <Separator />
                          <div className="flex justify-between font-semibold">
                            <span>Total Cost:</span>
                            <span>{orderTotal} {currentPair.quoteAsset}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Available:</span>
                      <span>{getPortfolioBalance(currentPair.quoteAsset).toLocaleString()} {currentPair.quoteAsset}</span>
                    </div>
                    
                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700"
                      disabled={!orderPrice || !orderAmount || parseFloat(orderPrice) <= 0 || parseFloat(orderAmount) <= 0}
                      onClick={handlePlaceOrder}
                    >
                      Buy {currentPair.baseAsset}
                    </Button>
                  </TabsContent>
                  
                  <TabsContent value="sell" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Order Type</label>
                      <Select value={orderType} onValueChange={setOrderType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="limit">Limit Order</SelectItem>
                          <SelectItem value="market">Market Order</SelectItem>
                          <SelectItem value="stop">Stop Order</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Price ({currentPair.quoteAsset})</label>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={orderPrice}
                        onChange={(e) => setOrderPrice(e.target.value)}
                        step="0.0001"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-sm font-medium">Amount ({currentPair.baseAsset})</label>
                        <span className="text-xs text-muted-foreground">
                          Available: {getPortfolioBalance(currentPair.baseAsset).toLocaleString()} {currentPair.baseAsset}
                        </span>
                      </div>
                      <Input 
                        type="number" 
                        placeholder="0.00" 
                        value={orderAmount}
                        onChange={(e) => setOrderAmount(e.target.value)}
                        step="0.01"
                      />
                    </div>

                    {/* LTRY Token Toggle */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 space-y-3 sm:space-y-0">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor="ltry-toggle-sell">Use LTRY Token</Label>
                          <Switch
                            id="ltry-toggle-sell"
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

                    {/* Order Summary */}
                    {orderPrice && orderAmount && parseFloat(orderPrice) > 0 && parseFloat(orderAmount) > 0 && (
                      <div className="p-4 border rounded-lg bg-muted/50">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Subtotal:</span>
                            <span>{(parseFloat(orderPrice) * parseFloat(orderAmount)).toFixed(4)} {currentPair.quoteAsset}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Commission ({useLTRY ? '2.5%' : '5%'}):</span>
                            <span>{calculateCommission(parseFloat(orderPrice) * parseFloat(orderAmount)).toFixed(4)} {currentPair.quoteAsset}</span>
                          </div>
                          {useLTRY && (
                            <div className="flex justify-between text-green-600">
                              <span>LTRY Savings:</span>
                              <span>-{(calculateCommission(parseFloat(orderPrice) * parseFloat(orderAmount)) * 0.5).toFixed(4)} {currentPair.quoteAsset}</span>
                            </div>
                          )}
                          <Separator />
                          <div className="flex justify-between font-semibold">
                            <span>Total Received:</span>
                            <span>{orderTotal} {currentPair.quoteAsset}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Available:</span>
                      <span>{getPortfolioBalance(currentPair.baseAsset).toLocaleString()} {currentPair.baseAsset}</span>
                    </div>
                    
                    <Button 
                      className="w-full bg-red-600 hover:bg-red-700"
                      disabled={!orderPrice || !orderAmount || parseFloat(orderPrice) <= 0 || parseFloat(orderAmount) <= 0}
                      onClick={handlePlaceOrder}
                    >
                      Sell {currentPair.baseAsset}
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Order Book */}
            <Card>
              <CardHeader>
                <CardTitle>Order Book</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-4">
                  {/* Sell Orders */}
                  <div>
                    <div className="px-4 py-2 bg-red-50 dark:bg-red-950/20">
                      <h4 className="text-sm font-medium text-red-600">Sell Orders</h4>
                    </div>
                    <div className="px-4 py-2 grid grid-cols-3 gap-2 text-xs text-muted-foreground border-b">
                      <span>Price</span>
                      <span className="text-center">Amount</span>
                      <span className="text-right">Total</span>
                    </div>
                    {mockSellOrders.slice(0, 5).map((order, index) => (
                      <div 
                        key={index} 
                        className="px-4 py-2 grid grid-cols-3 gap-2 text-xs hover:bg-accent/50 cursor-pointer"
                        onClick={() => setOrderPrice(order.price.toFixed(4))}
                      >
                        <span className="text-red-600">{order.price.toFixed(4)}</span>
                        <span className="text-center">{order.amount.toFixed(2)}</span>
                        <span className="text-right">{(order.price * order.amount).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Current Price */}
                  <div className="px-4 py-3 text-center border-y">
                    <div className="text-lg font-bold">${currentPair.price.toFixed(4)}</div>
                    <div className={`text-sm ${currentPair.change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {currentPair.change24h > 0 ? '+' : ''}{currentPair.change24h.toFixed(2)}%
                    </div>
                  </div>

                  {/* Buy Orders */}
                  <div>
                    <div className="px-4 py-2 bg-green-50 dark:bg-green-950/20">
                      <h4 className="text-sm font-medium text-green-600">Buy Orders</h4>
                    </div>
                    <div className="px-4 py-2 grid grid-cols-3 gap-2 text-xs text-muted-foreground border-b">
                      <span>Price</span>
                      <span className="text-center">Amount</span>
                      <span className="text-right">Total</span>
                    </div>
                    {mockBuyOrders.slice(0, 5).map((order, index) => (
                      <div 
                        key={index} 
                        className="px-4 py-2 grid grid-cols-3 gap-2 text-xs hover:bg-accent/50 cursor-pointer"
                        onClick={() => setOrderPrice(order.price.toFixed(4))}
                      >
                        <span className="text-green-600">{order.price.toFixed(4)}</span>
                        <span className="text-center">{order.amount.toFixed(2)}</span>
                        <span className="text-right">{(order.price * order.amount).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Trades and User Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Trades */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Trades</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Type</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTradeHistory.slice(0, 8).map((trade, index) => (
                      <TableRow key={index}>
                        <TableCell className="text-xs">{trade.time}</TableCell>
                        <TableCell className="text-xs">${trade.price.toFixed(4)}</TableCell>
                        <TableCell className="text-xs">{trade.amount.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={trade.type === 'buy' ? 'default' : 'destructive'}
                            className="text-xs"
                          >
                            {trade.type}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* User Orders */}
            <Card>
              <CardHeader>
                <CardTitle>My Orders</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {userTrades.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Pair</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userTrades.slice(0, 8).map((trade) => (
                        <TableRow key={trade.id}>
                          <TableCell className="text-xs">{trade.pair}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={trade.type === 'buy' ? 'default' : 'destructive'}
                              className="text-xs"
                            >
                              {trade.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-xs">${trade.price.toFixed(4)}</TableCell>
                          <TableCell className="text-xs">{trade.amount.toFixed(2)}</TableCell>
                          <TableCell>
                            <Badge 
                              variant={trade.status === 'completed' ? 'default' : 'secondary'}
                              className="text-xs"
                            >
                              {trade.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="p-8 text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-muted flex items-center justify-center">
                      <ArrowUpDown className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">No orders yet</p>
                    <p className="text-xs text-muted-foreground">Your trading history will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
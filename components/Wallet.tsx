import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { 
  Wallet as WalletIcon,
  ArrowUpRight, 
  ArrowDownLeft,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Copy,
  ExternalLink,
  History,
  CreditCard,
  Banknote,
  Bitcoin,
  Hexagon
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

type Currency = 'USD' | 'EUR' | 'BTC' | 'ETH' | 'LTRY';

interface WalletProps {
  selectedCurrency: Currency;
}

export function Wallet({ selectedCurrency }: WalletProps) {
  // Wallet balances state
  const [balances, setBalances] = useState([
    {
      id: 'usd',
      currency: 'USD',
      symbol: '$',
      balance: 5420.15,
      change: +2.3,
      icon: <DollarSign className="w-4 h-4" />,
      bgColor: 'bg-green-600',
      textColor: 'text-green-600'
    },
    {
      id: 'eur',
      currency: 'EUR',
      symbol: '€',
      balance: 2180.45,
      change: +1.8,
      icon: <span className="font-bold">€</span>,
      bgColor: 'bg-blue-600',
      textColor: 'text-blue-600'
    },
    {
      id: 'btc',
      currency: 'BTC',
      symbol: '₿',
      balance: 0.25418,
      change: +4.7,
      icon: <Bitcoin className="w-4 h-4" />,
      bgColor: 'bg-orange-500',
      textColor: 'text-orange-500'
    },
    {
      id: 'eth',
      currency: 'ETH',
      symbol: 'Ξ',
      balance: 2.1847,
      change: +3.1,
      icon: <span className="font-bold">Ξ</span>,
      bgColor: 'bg-purple-600',
      textColor: 'text-purple-600'
    },
    {
      id: 'ltry',
      currency: 'LTRY',
      symbol: 'LTRY',
      balance: 15420.85,
      change: +5.2,
      icon: <span className="font-bold text-xs">LT</span>,
      bgColor: 'bg-gradient-to-r from-purple-600 to-blue-600',
      textColor: 'text-purple-600'
    }
  ]);

  // Transaction history state
  const [transactions] = useState([
    {
      id: '1',
      type: 'deposit',
      currency: 'USD',
      amount: 500.00,
      status: 'completed',
      timestamp: '2024-01-28 14:30:00',
      txHash: '0xabc123...def456'
    },
    {
      id: '2',
      type: 'withdraw',
      currency: 'BTC',
      amount: 0.05,
      status: 'pending',
      timestamp: '2024-01-28 12:15:00',
      txHash: '0x789xyz...123abc'
    },
    {
      id: '3',
      type: 'exchange',
      currency: 'ETH',
      amount: 1.0,
      status: 'completed',
      timestamp: '2024-01-27 18:45:00',
      txHash: '0x456def...789ghi',
      exchangeDetails: 'ETH → USD (Rate: $2,340.50)'
    },
    {
      id: '4',
      type: 'deposit',
      currency: 'LTRY',
      amount: 2500.00,
      status: 'completed',
      timestamp: '2024-01-27 09:20:00',
      txHash: '0xltry123...456def'
    },
    {
      id: '5',
      type: 'exchange',
      currency: 'EUR',
      amount: 300.00,
      status: 'completed',
      timestamp: '2024-01-26 16:30:00',
      txHash: '0xeur789...abc123',
      exchangeDetails: 'EUR → BTC (Rate: 0.000045 BTC/EUR)'
    }
  ]);

  // Dialog states
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [exchangeOpen, setExchangeOpen] = useState(false);
  
  // Form states
  const [selectedWalletCurrency, setSelectedWalletCurrency] = useState('usd');
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [fromCurrency, setFromCurrency] = useState('usd');
  const [toCurrency, setToCurrency] = useState('eur');
  const [exchangeAmount, setExchangeAmount] = useState('');
  const [estimatedReceive, setEstimatedReceive] = useState(0);

  // Loading states
  const [isProcessing, setIsProcessing] = useState(false);

  // Helper functions
  const formatBalance = (balance: number, currency: string) => {
    if (currency === 'BTC' || currency === 'ETH') {
      return balance.toFixed(6);
    }
    return balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const getTotalPortfolioValue = () => {
    // Mock calculation - in real app would use current exchange rates
    const usdValue = balances[0].balance;
    const eurValue = balances[1].balance * 1.1; // Mock EUR to USD rate
    const btcValue = balances[2].balance * 45000; // Mock BTC to USD rate
    const ethValue = balances[3].balance * 2400; // Mock ETH to USD rate
    const ltryValue = balances[4].balance * 0.12; // Mock LTRY to USD rate
    
    const totalUsdValue = usdValue + eurValue + btcValue + ethValue + ltryValue;
    
    // Convert total USD value to selected currency
    switch (selectedCurrency) {
      case 'EUR':
        return totalUsdValue * 0.91; // USD to EUR
      case 'BTC':
        return totalUsdValue / 45000; // USD to BTC
      case 'ETH':
        return totalUsdValue / 2400; // USD to ETH
      case 'LTRY':
        return totalUsdValue * 8.33; // USD to LTRY
      default:
        return totalUsdValue; // USD
    }
  };

  const formatTotalPortfolioValue = (value: number, currency: Currency) => {
    const currencyFormatters = {
      USD: { symbol: '$', locale: 'en-US', prefix: true },
      EUR: { symbol: '€', locale: 'en-US', prefix: true },
      BTC: { symbol: ' BTC', locale: 'en-US', prefix: false },
      ETH: { symbol: ' ETH', locale: 'en-US', prefix: false },
      LTRY: { symbol: ' LTRY', locale: 'en-US', prefix: false }
    };

    const formatter = currencyFormatters[currency];
    const formattedValue = value.toLocaleString(formatter.locale, { 
      minimumFractionDigits: currency === 'BTC' || currency === 'ETH' ? 6 : 2, 
      maximumFractionDigits: currency === 'BTC' || currency === 'ETH' ? 6 : 2 
    });

    return formatter.prefix 
      ? `${formatter.symbol}${formattedValue}`
      : `${formattedValue}${formatter.symbol}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Transaction hash copied to clipboard');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Completed</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Failed</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'withdraw':
        return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'exchange':
        return <RefreshCw className="w-4 h-4 text-blue-600" />;
      default:
        return <History className="w-4 h-4" />;
    }
  };

  // Transaction handlers
  const handleDeposit = () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    setIsProcessing(true);
    toast.info('Processing deposit...');

    setTimeout(() => {
      const currency = balances.find(b => b.id === selectedWalletCurrency);
      if (currency) {
        setBalances(prev => prev.map(balance => 
          balance.id === selectedWalletCurrency 
            ? { ...balance, balance: balance.balance + parseFloat(depositAmount) }
            : balance
        ));
        toast.success(`Successfully deposited ${depositAmount} ${currency.currency}`);
        setDepositAmount('');
        setDepositOpen(false);
      }
      setIsProcessing(false);
    }, 2000);
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    if (!withdrawAddress.trim()) {
      toast.error('Please enter a withdrawal address');
      return;
    }

    const currency = balances.find(b => b.id === selectedWalletCurrency);
    if (currency && parseFloat(withdrawAmount) > currency.balance) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    toast.info('Processing withdrawal...');

    setTimeout(() => {
      if (currency) {
        setBalances(prev => prev.map(balance => 
          balance.id === selectedWalletCurrency 
            ? { ...balance, balance: balance.balance - parseFloat(withdrawAmount) }
            : balance
        ));
        toast.success(`Successfully withdrew ${withdrawAmount} ${currency.currency}`);
        setWithdrawAmount('');
        setWithdrawAddress('');
        setWithdrawOpen(false);
      }
      setIsProcessing(false);
    }, 2000);
  };

  const handleExchange = () => {
    if (!exchangeAmount || parseFloat(exchangeAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const fromCurrencyData = balances.find(b => b.id === fromCurrency);
    if (fromCurrencyData && parseFloat(exchangeAmount) > fromCurrencyData.balance) {
      toast.error('Insufficient balance');
      return;
    }

    setIsProcessing(true);
    toast.info('Processing exchange...');

    setTimeout(() => {
      // Mock exchange calculation
      const receiveAmount = estimatedReceive;
      
      setBalances(prev => prev.map(balance => {
        if (balance.id === fromCurrency) {
          return { ...balance, balance: balance.balance - parseFloat(exchangeAmount) };
        }
        if (balance.id === toCurrency) {
          return { ...balance, balance: balance.balance + receiveAmount };
        }
        return balance;
      }));

      const fromCurrencyData = balances.find(b => b.id === fromCurrency);
      const toCurrencyData = balances.find(b => b.id === toCurrency);
      
      toast.success(`Successfully exchanged ${exchangeAmount} ${fromCurrencyData?.currency} for ${receiveAmount.toFixed(6)} ${toCurrencyData?.currency}`);
      setExchangeAmount('');
      setEstimatedReceive(0);
      setExchangeOpen(false);
      setIsProcessing(false);
    }, 3000);
  };

  // Calculate estimated receive amount for exchange
  const calculateExchange = (amount: string) => {
    if (!amount || parseFloat(amount) <= 0) {
      setEstimatedReceive(0);
      return;
    }

    // Mock exchange rates
    const rates: Record<string, Record<string, number>> = {
      usd: { eur: 0.91, btc: 0.000022, eth: 0.00042, ltry: 8.33 },
      eur: { usd: 1.10, btc: 0.000024, eth: 0.00046, ltry: 9.17 },
      btc: { usd: 45000, eur: 40900, eth: 18.75, ltry: 375000 },
      eth: { usd: 2400, eur: 2180, btc: 0.053, ltry: 20000 },
      ltry: { usd: 0.12, eur: 0.11, btc: 0.0000027, eth: 0.00005 }
    };

    const rate = rates[fromCurrency]?.[toCurrency] || 1;
    setEstimatedReceive(parseFloat(amount) * rate);
  };

  return (
    <div className="space-y-6">
      {/* Wallet Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <WalletIcon className="w-6 h-6 text-purple-600" />
            <span>Multi-Currency Wallet</span>
          </CardTitle>
          <CardDescription>Manage your LOOTORY wallet balances and transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-2">Total Portfolio Value</p>
            <p className="text-3xl font-bold">{formatTotalPortfolioValue(getTotalPortfolioValue(), selectedCurrency)}</p>
          </div>
          
          {/* Quick Action Buttons */}
          <div className="flex flex-wrap gap-2 justify-center">
            <Dialog open={depositOpen} onOpenChange={setDepositOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center space-x-2">
                  <ArrowDownLeft className="w-4 h-4" />
                  <span>Deposit</span>
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Deposit Funds</DialogTitle>
                  <DialogDescription>Add funds to your LOOTORY wallet</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Currency</Label>
                    <Select value={selectedWalletCurrency} onValueChange={setSelectedWalletCurrency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {balances.map(balance => (
                          <SelectItem key={balance.id} value={balance.id}>
                            <div className="flex items-center space-x-2">
                              {balance.icon}
                              <span>{balance.currency}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Amount</Label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                    />
                  </div>
                  <Button 
                    onClick={handleDeposit} 
                    className="w-full"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Deposit'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={withdrawOpen} onOpenChange={setWithdrawOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <ArrowUpRight className="w-4 h-4 mr-2" />
                  Withdraw
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Withdraw Funds</DialogTitle>
                  <DialogDescription>Withdraw funds from your LOOTORY wallet</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label>Currency</Label>
                    <Select value={selectedWalletCurrency} onValueChange={setSelectedWalletCurrency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {balances.map(balance => (
                          <SelectItem key={balance.id} value={balance.id}>
                            <div className="flex items-center space-x-2">
                              {balance.icon}
                              <span>{balance.currency}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Amount</Label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                    />
                    {selectedWalletCurrency && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Available: {formatBalance(balances.find(b => b.id === selectedWalletCurrency)?.balance || 0, balances.find(b => b.id === selectedWalletCurrency)?.currency || '')} {balances.find(b => b.id === selectedWalletCurrency)?.currency}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label>Withdrawal Address</Label>
                    <Input
                      placeholder="Enter wallet address"
                      value={withdrawAddress}
                      onChange={(e) => setWithdrawAddress(e.target.value)}
                    />
                  </div>
                  <Button 
                    onClick={handleWithdraw} 
                    className="w-full"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Withdraw'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={exchangeOpen} onOpenChange={setExchangeOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Exchange
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Exchange Currencies</DialogTitle>
                  <DialogDescription>Convert between different currencies</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>From</Label>
                      <Select value={fromCurrency} onValueChange={setFromCurrency}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {balances.map(balance => (
                            <SelectItem key={balance.id} value={balance.id}>
                              <div className="flex items-center space-x-2">
                                {balance.icon}
                                <span>{balance.currency}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>To</Label>
                      <Select value={toCurrency} onValueChange={setToCurrency}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {balances.filter(b => b.id !== fromCurrency).map(balance => (
                            <SelectItem key={balance.id} value={balance.id}>
                              <div className="flex items-center space-x-2">
                                {balance.icon}
                                <span>{balance.currency}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>Amount</Label>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={exchangeAmount}
                      onChange={(e) => {
                        setExchangeAmount(e.target.value);
                        calculateExchange(e.target.value);
                      }}
                    />
                    {fromCurrency && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Available: {formatBalance(balances.find(b => b.id === fromCurrency)?.balance || 0, balances.find(b => b.id === fromCurrency)?.currency || '')} {balances.find(b => b.id === fromCurrency)?.currency}
                      </p>
                    )}
                  </div>
                  {estimatedReceive > 0 && (
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">You will receive approximately:</p>
                      <p className="font-medium">
                        {formatBalance(estimatedReceive, balances.find(b => b.id === toCurrency)?.currency || '')} {balances.find(b => b.id === toCurrency)?.currency}
                      </p>
                    </div>
                  )}
                  <Button 
                    onClick={handleExchange} 
                    className="w-full"
                    disabled={isProcessing || estimatedReceive === 0}
                  >
                    {isProcessing ? 'Processing...' : 'Exchange'}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="balances" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="balances">Currency Balances</TabsTrigger>
          <TabsTrigger value="transactions">Transaction History</TabsTrigger>
        </TabsList>

        <TabsContent value="balances" className="space-y-6">
          {/* Currency Balances */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {balances.map((balance) => (
              <Card key={balance.id} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 ${balance.bgColor} rounded-lg flex items-center justify-center text-white`}>
                        {balance.icon}
                      </div>
                      <div>
                        <h3 className="font-medium">{balance.currency}</h3>
                        <p className="text-sm text-muted-foreground">
                          {balance.currency === 'LTRY' ? 'LOOTORY Token' : balance.currency}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">
                      {balance.symbol} {formatBalance(balance.balance, balance.currency)}
                    </div>
                    <div className={`flex items-center space-x-1 text-sm ${
                      balance.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {balance.change >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      <span>{balance.change >= 0 ? '+' : ''}{balance.change}% today</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          {/* Transaction History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <History className="w-5 h-5" />
                <span>Transaction History</span>
              </CardTitle>
              <CardDescription>View all your recent transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        {getTransactionIcon(transaction.type)}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium capitalize">{transaction.type}</h4>
                          <Badge variant="outline">{transaction.currency}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{transaction.timestamp}</p>
                        {transaction.exchangeDetails && (
                          <p className="text-xs text-blue-600">{transaction.exchangeDetails}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className={`font-medium ${
                        transaction.type === 'deposit' ? 'text-green-600' :
                        transaction.type === 'withdraw' ? 'text-red-600' : 'text-blue-600'
                      }`}>
                        {transaction.type === 'withdraw' ? '-' : ''}
                        {formatBalance(transaction.amount, transaction.currency)} {transaction.currency}
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(transaction.status)}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0"
                          onClick={() => copyToClipboard(transaction.txHash)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
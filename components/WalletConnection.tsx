import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Copy, Wallet, ExternalLink, CheckCircle, AlertCircle, Gamepad2, Network } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { 
  walletOptions, 
  gameAccounts, 
  mockWalletAddresses, 
  mockBalances, 
  supportedNetworks,
  type WalletOption,
  type ConnectedWallet,
  type GameAccount
} from '../data/walletData';

export function WalletConnection() {
  const [connectedWallets, setConnectedWallets] = useState<ConnectedWallet[]>([]);
  const [connectedGames, setConnectedGames] = useState<GameAccount[]>(
    gameAccounts.filter(account => account.status === 'connected')
  );
  const [isConnecting, setIsConnecting] = useState<string | null>(null);

  const handleConnect = async (walletId: string) => {
    const wallet = walletOptions.find(w => w.id === walletId);
    if (!wallet || wallet.status !== 'available') return;

    setIsConnecting(walletId);

    // Simulate connection delay
    setTimeout(() => {
      const randomBalance = mockBalances[Math.floor(Math.random() * mockBalances.length)];
      const fullAddress = mockWalletAddresses[walletId as keyof typeof mockWalletAddresses] || '0x0000000000000000000000000000000000000000';
      const shortAddress = `${fullAddress.substring(0, 6)}...${fullAddress.substring(fullAddress.length - 4)}`;
      
      const newWallet: ConnectedWallet = {
        id: walletId,
        name: wallet.name,
        icon: wallet.icon,
        address: shortAddress,
        balance: `${randomBalance.amount.toFixed(4)} ${randomBalance.symbol}`,
        network: wallet.networks?.[0] || 'Ethereum',
        type: wallet.type,
        lastActivity: new Date().toISOString().split('T')[0]
      };

      setConnectedWallets(prev => [...prev, newWallet]);
      setIsConnecting(null);
      toast.success(`${wallet.name} connected successfully!`);
    }, 2000);
  };

  const handleDisconnect = (walletId: string) => {
    const wallet = connectedWallets.find(w => w.id === walletId);
    setConnectedWallets(prev => prev.filter(w => w.id !== walletId));
    toast.success(`${wallet?.name} disconnected`);
  };

  const handleGameConnect = async (gameId: string) => {
    const game = gameAccounts.find(g => g.id === gameId);
    if (!game) return;

    setIsConnecting(gameId);
    
    setTimeout(() => {
      const updatedGame = { ...game, status: 'connected' as const };
      setConnectedGames(prev => [...prev, updatedGame]);
      setIsConnecting(null);
      toast.success(`${game.platform} connected successfully!`);
    }, 1500);
  };

  const handleGameDisconnect = (gameId: string) => {
    const game = connectedGames.find(g => g.id === gameId);
    setConnectedGames(prev => prev.filter(g => g.id !== gameId));
    toast.success(`${game?.platform} disconnected`);
  };

  const copyAddress = (address: string) => {
    // Find the full address
    const walletEntry = Object.entries(mockWalletAddresses).find(([_, addr]) => 
      addr.substring(0, 6) === address.substring(0, 6) && 
      addr.substring(addr.length - 4) === address.substring(address.length - 4)
    );
    const fullAddress = walletEntry ? walletEntry[1] : address;
    
    navigator.clipboard.writeText(fullAddress);
    toast.success('Address copied to clipboard');
  };

  const isWalletConnected = (walletId: string) => {
    return connectedWallets.some(w => w.id === walletId);
  };

  const isGameConnected = (gameId: string) => {
    return connectedGames.some(g => g.id === gameId);
  };

  return (
    <div className="space-y-6">
      {/* Connected Wallets Section */}
      {connectedWallets.length > 0 && (
        <Card className="bg-gradient-to-br from-slate-900/50 to-purple-900/20 border-purple-500/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-300">
              <CheckCircle className="w-5 h-5" />
              Connected Wallets
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {connectedWallets.map((wallet) => (
              <div
                key={wallet.id}
                className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-purple-500/20"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{wallet.icon}</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-white">{wallet.name}</span>
                      <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
                        Connected
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <span>{wallet.address}</span>
                      <button
                        onClick={() => copyAddress(wallet.address)}
                        className="p-1 hover:bg-slate-700 rounded transition-colors"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-sm text-slate-400 mt-1">
                      Balance: {wallet.balance} • {wallet.network}
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDisconnect(wallet.id)}
                  className="border-red-500/50 text-red-300 hover:bg-red-500/10"
                >
                  Disconnect
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Available Wallets Section */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-blue-900/20 border-blue-500/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-300">
            <Wallet className="w-5 h-5" />
            Cryptocurrency Wallets
          </CardTitle>
          <CardDescription className="text-slate-400">
            Connect your crypto wallets to trade digital assets and currencies
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {walletOptions.filter(w => w.type === 'crypto').map((wallet) => {
              const isConnected = isWalletConnected(wallet.id);
              const isConnectingThis = isConnecting === wallet.id;
              
              return (
                <div
                  key={wallet.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                    wallet.status === 'available' && !isConnected
                      ? 'bg-slate-800/30 border-slate-600/50 hover:border-blue-500/50 hover:bg-slate-800/50'
                      : wallet.status === 'coming-soon'
                      ? 'bg-slate-800/20 border-slate-700/30 opacity-60'
                      : 'bg-slate-800/20 border-slate-700/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{wallet.icon}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-white">{wallet.name}</span>
                        {wallet.status === 'coming-soon' && (
                          <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
                            Coming Soon
                          </Badge>
                        )}
                        {isConnected && (
                          <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
                            Connected
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-400 mb-1">{wallet.description}</p>
                      {wallet.networks && (
                        <div className="flex items-center gap-1">
                          <Network className="w-3 h-3 text-slate-500" />
                          <span className="text-xs text-slate-500">
                            {wallet.networks.slice(0, 2).join(', ')}
                            {wallet.networks.length > 2 && ` +${wallet.networks.length - 2} more`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {wallet.status === 'available' && !isConnected && (
                      <Button
                        onClick={() => handleConnect(wallet.id)}
                        disabled={isConnectingThis}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        {isConnectingThis ? 'Connecting...' : 'Connect'}
                      </Button>
                    )}
                    {wallet.status === 'coming-soon' && (
                      <Button disabled variant="secondary">
                        Coming Soon
                      </Button>
                    )}
                    {isConnected && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDisconnect(wallet.id)}
                        className="border-red-500/50 text-red-300 hover:bg-red-500/10"
                      >
                        Disconnect
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Gaming Accounts Section */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-orange-900/20 border-orange-500/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-orange-300">
            <Gamepad2 className="w-5 h-5" />
            Gaming Accounts
          </CardTitle>
          <CardDescription className="text-slate-400">
            Connect your gaming platform accounts to trade in-game items
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {gameAccounts.map((game) => {
              const isConnected = isGameConnected(game.id);
              const isConnectingThis = isConnecting === game.id;
              
              return (
                <div
                  key={game.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                    !isConnected
                      ? 'bg-slate-800/30 border-slate-600/50 hover:border-orange-500/50 hover:bg-slate-800/50'
                      : 'bg-slate-800/20 border-slate-700/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{game.icon}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-white">{game.platform}</span>
                        {isConnected && (
                          <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
                            Connected
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-400 mb-1">
                        {isConnected ? `@${game.username}` : 'Connect to start trading'}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{game.gamesSupported.length} games</span>
                        {isConnected && (
                          <>
                            <span>•</span>
                            <span>{game.totalItems} items</span>
                            <span>•</span>
                            <span className="text-green-400">{game.estimatedValue}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {!isConnected && (
                      <Button
                        onClick={() => handleGameConnect(game.id)}
                        disabled={isConnectingThis}
                        className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                      >
                        {isConnectingThis ? 'Connecting...' : 'Connect'}
                      </Button>
                    )}
                    {isConnected && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleGameDisconnect(game.id)}
                        className="border-red-500/50 text-red-300 hover:bg-red-500/10"
                      >
                        Disconnect
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Security Notice */}
      <Card className="bg-gradient-to-br from-slate-900/50 to-amber-900/20 border-amber-500/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-slate-300">
              <p className="font-medium text-amber-300 mb-1">Security Notice</p>
              <p>
                Only connect wallets you trust. LOOTORY will never ask for your private keys or seed phrases.
                Always verify URLs and only use official wallet extensions.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 mt-2 transition-colors"
              >
                Learn about wallet security
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { NotificationsPanel } from './NotificationsPanel';
import { GlobalSearch } from './GlobalSearch';
import { ThemeToggle } from './ThemeToggle';
import { useNotifications } from '../utils/notificationsContext';
import { useGitHub } from '../utils/githubContext';
import { DeveloperBadge } from './DeveloperBadge';
import { 
  TrendingUp, 
  Wallet, 
  Vote, 
  Settings, 
  Search,
  Bell,
  Menu,
  X,
  ShoppingBag,
  BarChart3,
  ChevronDown,
  Check,
  LogOut,
  MoreVertical,
  CreditCard
} from 'lucide-react';

import { User } from '../utils/supabase/client';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout?: () => void;
  selectedCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  user?: User | null;
}

type Currency = 'USD' | 'EUR' | 'BTC' | 'ETH' | 'LTRY';

export function Navigation({ activeTab, onTabChange, onLogout, selectedCurrency, onCurrencyChange, user }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);
  
  const { getUnreadCount } = useNotifications();

  const walletBalances = {
    USD: { amount: '$12,847.50', short: '$12.8K', icon: '$', color: 'text-green-600', bgColor: 'bg-green-600' },
    EUR: { amount: '€11,420.30', short: '€11.4K', icon: '€', color: 'text-blue-600', bgColor: 'bg-blue-600' },
    BTC: { amount: '0.25418 BTC', short: '0.254 BTC', icon: '₿', color: 'text-orange-500', bgColor: 'bg-orange-500' },
    ETH: { amount: '4.8972 ETH', short: '4.90 ETH', icon: 'Ξ', color: 'text-purple-600', bgColor: 'bg-purple-600' },
    LTRY: { amount: '15,847 LTRY', short: '15.8K LTRY', icon: 'L', color: 'text-yellow-500', bgColor: 'bg-yellow-500' }
  };

  const currencies: Currency[] = ['USD', 'EUR', 'BTC', 'ETH', 'LTRY'];

  const handleCurrencySelect = (currency: Currency) => {
    onCurrencyChange(currency);
    setIsPopoverOpen(false);
  };

  const currentBalance = walletBalances[selectedCurrency];
  const unreadNotificationsCount = getUnreadCount();

  const baseNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'items-trading', label: 'Items Trading', icon: ShoppingBag },
    { id: 'currency-trading', label: 'Currency Trading', icon: BarChart3 },
    { id: 'portfolio', label: 'Portfolio', icon: Wallet },
    { id: 'staking', label: 'Staking', icon: TrendingUp },
    { id: 'voting', label: 'Voting', icon: Vote }
  ];

  const navItems = baseNavItems;

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onTabChange('dashboard')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">L</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-500 to-blue-600 bg-clip-text text-transparent">
                LOOTORY
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    activeTab === item.id
                      ? 'text-primary bg-accent'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right side items */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden sm:flex"
              onClick={() => setIsGlobalSearchOpen(true)}
            >
              <Search className="w-4 h-4" />
            </Button>

            {/* Theme Toggle */}
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            {/* Notifications */}
            <Popover open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="w-4 h-4" />
                  {unreadNotificationsCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 bg-red-500 text-xs flex items-center justify-center">
                      {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-fit p-0" align="end" sideOffset={8}>
                <NotificationsPanel 
                  onClose={() => setIsNotificationsOpen(false)}
                  onNavigateToAllNotifications={() => {
                    onTabChange('all-notifications');
                    setIsNotificationsOpen(false);
                  }}
                />
              </PopoverContent>
            </Popover>

            {/* Multi-Currency Wallet Button */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden sm:flex hover:bg-accent"
              onClick={() => onTabChange('wallet')}
              title="Multi-Currency Wallet"
            >
              <CreditCard className="w-4 h-4" />
            </Button>

            {/* Currency Filter Dropdown */}
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <button className="hidden sm:flex items-center space-x-2 bg-accent px-3 py-1 rounded-full hover:bg-accent/80 transition-colors cursor-pointer">
                  <Wallet className="w-4 h-4 text-muted-foreground" />
                  <div className="flex items-center space-x-2 text-sm font-medium">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white ${currentBalance.bgColor}`}>
                      {currentBalance.icon}
                    </div>
                    <span className={currentBalance.color}>{currentBalance.short}</span>
                  </div>
                  <ChevronDown className="w-3 h-3 text-muted-foreground" />
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-48 p-2" align="end">
                <div className="space-y-1">
                  <div className="px-2 py-1 text-xs font-medium text-muted-foreground">
                    Select Currency
                  </div>
                  {currencies.map((currency) => {
                    const balance = walletBalances[currency];
                    return (
                      <button
                        key={currency}
                        onClick={() => handleCurrencySelect(currency)}
                        className={`w-full flex items-center justify-between px-2 py-2 rounded-md text-sm hover:bg-accent transition-colors ${
                          selectedCurrency === currency ? 'bg-accent' : ''
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white ${balance.bgColor}`}>
                            {balance.icon}
                          </div>
                          <div className="text-left">
                            <div className="font-medium">{currency}</div>
                            <div className={`text-xs ${balance.color}`}>{balance.amount}</div>
                          </div>
                        </div>
                        {selectedCurrency === currency && (
                          <Check className="w-4 h-4 text-primary" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </PopoverContent>
            </Popover>

            {/* User Avatar Menu */}
            <Popover open={isUserMenuOpen} onOpenChange={setIsUserMenuOpen}>
              <PopoverTrigger asChild>
                <button className="focus:outline-none focus:ring-2 focus:ring-primary rounded-full">
                  <Avatar className="w-8 h-8 hover:opacity-80 transition-opacity">
                    <AvatarImage src="https://images.unsplash.com/photo-1752486268262-6ce6b339a8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBnbGFzc2VzJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
                    <AvatarFallback>
                      {user?.user_metadata?.username?.slice(0, 2).toUpperCase() || 
                       user?.email?.slice(0, 2).toUpperCase() || 'GM'}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-2" align="end">
                <div className="space-y-1">
                  <div className="px-3 py-2 border-b border-border">
                    <p className="font-medium text-sm">
                      {user?.user_metadata?.username || user?.email?.split('@')[0] || 'GameMaster Pro'}
                    </p>
                    <p className="text-xs text-muted-foreground">{user?.email || 'gamer.trader@lootory.io'}</p>
                  </div>
                  <button
                    onClick={() => {
                      onTabChange('profile');
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    <span>Profile Settings</span>
                  </button>
                  {onLogout && (
                    <button
                      onClick={() => {
                        onLogout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm hover:bg-accent transition-colors text-red-600 hover:text-red-700"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  )}
                </div>
              </PopoverContent>
            </Popover>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onTabChange(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                      activeTab === item.id
                        ? 'text-primary bg-accent'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              {/* Mobile Wallet Button */}
              <button
                onClick={() => {
                  onTabChange('wallet');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                  activeTab === 'wallet'
                    ? 'text-primary bg-accent'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Wallet</span>
              </button>
              
              {/* Mobile Currency Filter */}
              <div className="border-t mt-2 pt-4">
                <div className="px-3 py-1 text-xs font-medium text-muted-foreground mb-2">
                  Select Currency
                </div>
                <div className="space-y-1">
                  {currencies.map((currency) => {
                    const balance = walletBalances[currency];
                    return (
                      <button
                        key={currency}
                        onClick={() => handleCurrencySelect(currency)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-accent/50 transition-colors ${
                          selectedCurrency === currency ? 'bg-accent' : ''
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white ${balance.bgColor}`}>
                            {balance.icon}
                          </div>
                          <div className="text-left">
                            <div className="text-sm font-medium">{currency}</div>
                            <div className={`text-xs ${balance.color}`}>{balance.amount}</div>
                          </div>
                        </div>
                        {selectedCurrency === currency && (
                          <Check className="w-4 h-4 text-primary" />
                        )}
                      </button>
                    );
                  })}
                </div>
                
                {/* Mobile Theme Toggle and Notifications */}
              <div className="border-t mt-4 pt-4 space-y-2">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <ThemeToggle />
                </div>
                
                <button
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Bell className="w-4 h-4" />
                    <span>Notifications</span>
                  </div>
                  {unreadNotificationsCount > 0 && (
                    <Badge className="w-5 h-5 p-0 bg-red-500 text-xs flex items-center justify-center">
                      {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                    </Badge>
                  )}
                </button>
              </div>

              {/* Mobile Profile and Logout */}
                <div className="border-t mt-4 pt-4 space-y-1">
                  <button
                    onClick={() => {
                      onTabChange('profile');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                      activeTab === 'profile'
                        ? 'text-primary bg-accent'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                    }`}
                  >
                    <Settings className="w-4 h-4" />
                    <span>Profile</span>
                  </button>
                  {onLogout && (
                    <button
                      onClick={() => {
                        onLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-3 px-3 py-2 rounded-md text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Mobile Notifications Panel */}
              {isNotificationsOpen && (
                <div className="border-t mt-4 pt-4">
                  <div className="px-3">
                    <NotificationsPanel 
                      onClose={() => setIsNotificationsOpen(false)}
                      onNavigateToAllNotifications={() => {
                        onTabChange('all-notifications');
                        setIsNotificationsOpen(false);
                        setIsMobileMenuOpen(false);
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Global Search Modal */}
      <GlobalSearch 
        isOpen={isGlobalSearchOpen} 
        onClose={() => setIsGlobalSearchOpen(false)} 
      />
    </nav>
  );
}
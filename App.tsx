import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Portfolio } from './components/Portfolio';
import { Staking } from './components/Staking';
import { Voting } from './components/Voting';
import { ItemsTrading } from './components/ItemsTrading';
import { CurrencyTrading } from './components/CurrencyTrading';
import { Wallet } from './components/Wallet';
import { Profile } from './components/Profile';
import { AllNotifications } from './components/AllNotifications';
import { SEOHead } from './components/SEOHead';
import { PublicLanding } from './components/PublicLanding';
import { SEODebugger } from './components/SEODebugger';

import { AuthPage } from './components/AuthPage';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import { supabase, type User, testSupabaseConnection } from './utils/supabase/client';
import { ThemeProvider } from './utils/themeContext';
import { NotificationsProvider } from './utils/notificationsContext';
import { GitHubProvider } from './utils/githubContext';
import { ThemeToggle } from './components/ThemeToggle';
import { handleAuthError, isAuthError } from './utils/authErrorHandler';
import { seoConfigs } from './utils/seoUtils';

type Currency = 'USD' | 'EUR' | 'BTC' | 'ETH' | 'LTRY';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USD');
  const [tradingCurrency, setTradingCurrency] = useState<string | undefined>(undefined);
  const [showAuth, setShowAuth] = useState(false);
  const [showSEODebugger, setShowSEODebugger] = useState(false);

  // Failsafe: prevent infinite loading
  useEffect(() => {
    const maxLoadingTime = setTimeout(() => {
      if (isLoading) {
        console.warn('App loading timeout - forcing ready state');
        setIsLoading(false);
        setUser(null);
      }
    }, 15000); // 15 second maximum loading time

    return () => clearTimeout(maxLoadingTime);
  }, [isLoading]);

  // Check for existing authentication on app load
  useEffect(() => {
    // Test Supabase connection in background (non-blocking)
    testSupabaseConnection().then(result => {
      if (!result.success) {
        console.warn('⚠️ Supabase connection test failed:', result.error);
        // Only show toast if it's not a timeout (which might indicate slow network)
        if (!result.error?.includes('timeout')) {
          toast.error('Database connection issue detected', {
            description: 'Some features may be limited. Please refresh if issues persist.',
            duration: 5000
          });
        }
      } else {
        console.log('✅ Supabase connection test successful');
      }
    }).catch(err => {
      console.warn('Connection test failed silently:', err);
    });

    // Get initial session with timeout protection
    const getSessionWithTimeout = async () => {
      try {
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Auth session timeout')), 10000);
        });
        
        const sessionPromise = supabase.auth.getSession();
        const { data: { session }, error } = await Promise.race([sessionPromise, timeoutPromise]) as any;
        
        if (error) {
          console.error('Session error:', error);
          if (isAuthError(error)) {
            handleInvalidRefreshToken();
            return;
          }
        }
        setUser(session?.user ?? null);
        setIsLoading(false);
      } catch (error) {
        console.error('Auth session timeout or error:', error);
        // Fail gracefully - assume no user and continue
        setUser(null);
        setIsLoading(false);
      }
    };

    getSessionWithTimeout();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state changed:', event, !!session);
        setUser(session?.user ?? null);
        setIsLoading(false);
        
        // Handle different auth events
        if (event === 'SIGNED_OUT') {
          setActiveTab('dashboard');
        }
        
        // Handle token refresh errors
        if (event === 'TOKEN_REFRESHED' && !session) {
          console.warn('Token refresh failed, clearing user state');
          setUser(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Handle invalid refresh token by clearing auth state
  const handleInvalidRefreshToken = () => {
    console.log('Handling invalid refresh token, clearing auth state');
    
    // Clear local state immediately (no async operations that might hang)
    setUser(null);
    setIsLoading(false);
    setActiveTab('dashboard');
    
    // Try to clear session locally (non-blocking)
    supabase.auth.signOut({ scope: 'local' }).catch(error => {
      console.warn('Local signout failed:', error);
    });
    
    // Show user-friendly message
    toast.info('Session expired. Please sign in again.', {
      description: 'Your authentication session has expired for security reasons.',
      duration: 5000,
    });
  };

  // Reset trading currency when navigating away from currency trading
  useEffect(() => {
    if (activeTab !== 'currency-trading') {
      setTradingCurrency(undefined);
    }
  }, [activeTab]);

  const handleAuthenticated = () => {
    // Authentication is handled by the auth state listener
    // This function is kept for compatibility with AuthPage component
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
        // If there's an error with the API signout, fallback to local signout
        if (isAuthError(error)) {
          await handleAuthError(error);
        }
      }
    } catch (error) {
      console.error('Error during logout:', error);
      // Fallback to local signout to ensure user state is cleared
      try {
        await supabase.auth.signOut({ scope: 'local' });
      } catch (localError) {
        console.error('Error during local signout:', localError);
      }
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigateToWallet={() => setActiveTab('wallet')} />;
      case 'items-trading':
        return <ItemsTrading selectedCurrency={selectedCurrency} />;
      case 'currency-trading':
        return <CurrencyTrading initialCurrency={tradingCurrency} />;

      case 'portfolio':
        return <Portfolio onNavigateToCurrencyTrading={(currency) => {
          setTradingCurrency(currency);
          setActiveTab('currency-trading');
        }} />;
      case 'staking':
        return <Staking />;
      case 'voting':
        return <Voting />;
      case 'wallet':
        return <Wallet selectedCurrency={selectedCurrency} />;
      case 'profile':
        return <Profile />;
      case 'all-notifications':
        return <AllNotifications onBack={() => setActiveTab('dashboard')} />;

      default:
        return <Dashboard onNavigateToWallet={() => setActiveTab('wallet')} />;
    }
  };

  // Get current page SEO config
  const getCurrentSEOConfig = () => {
    // If user is not authenticated, show public homepage SEO
    if (!user) {
      return {
        title: "LOOTORY - Gaming Assets Trading Platform | P2P Trading for Web3 & Web2 Games",
        description: "Trade gaming assets, skins, NFTs, and game currencies on LOOTORY. Peer-to-peer trading platform for web3 and web2 games with LTRY token rewards, staking, and governance.",
        keywords: "gaming assets trading, NFT trading, game skins, cryptocurrency trading, P2P trading, web3 gaming, game currencies, LTRY token, staking, gaming marketplace",
        canonicalUrl: "https://lootory.gg",
        noIndex: false
      };
    }
    
    const config = seoConfigs[activeTab];
    if (config) {
      return config;
    }
    
    // Default SEO for dashboard
    return {
      title: "Dashboard - LOOTORY Gaming Trading Platform",
      description: "Access your LOOTORY dashboard to manage your gaming assets, view portfolio, track trades, and monitor LTRY token rewards.",
      keywords: "gaming dashboard, trading portfolio, LTRY rewards, gaming assets management",
      canonicalUrl: "https://lootory.gg/dashboard",
      noIndex: false
    };
  };

  return (
    <ThemeProvider>
      <GitHubProvider>
        <NotificationsProvider>
      {/* SEO Head - Always render for better indexing */}
      <SEOHead 
        {...getCurrentSEOConfig()}
        noIndex={false} // Explicitly allow indexing for all pages
      />
      
      {/* Loading state */}
      {isLoading && (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto animate-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.58 16.09l-1.09-7.66A3 3 0 0 0 17.54 6H16V5a3 3 0 0 0-6 0v1H8.46a3 3 0 0 0-2.95 2.43L4.42 16.09A3 3 0 0 0 7.34 20h9.32a3 3 0 0 0 2.92-3.91zM12 4a1 1 0 0 1 1 1v1h-2V5a1 1 0 0 1 1-1zm4.34 14H7.34a1 1 0 0 1-.97-1.3l1.09-7.66A1 1 0 0 1 8.46 8h7.08a1 1 0 0 1 1 .81l1.09 7.66a1 1 0 0 1-.97 1.3z"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
              LOOTORY
            </h1>
            <p className="text-slate-300">Loading your trading platform...</p>
          </div>
        </div>
      )}

      {/* Show public landing page or auth page if not authenticated */}
      {!isLoading && !user && (
        <div className="min-h-screen">
          <div className="absolute top-4 right-4 z-50">
            <ThemeToggle />
          </div>
          
          {!showAuth ? (
            <PublicLanding onShowAuth={() => setShowAuth(true)} />
          ) : (
            <div className="min-h-screen bg-background">
              <AuthPage onAuthenticated={handleAuthenticated} />
            </div>
          )}
        </div>
      )}

      {/* Show main application if authenticated */}
      {!isLoading && user && (
        <div className="min-h-screen bg-background flex flex-col" data-authenticated="true">
          <Navigation 
            activeTab={activeTab} 
            onTabChange={setActiveTab}
            onLogout={handleLogout}
            selectedCurrency={selectedCurrency}
            onCurrencyChange={setSelectedCurrency}
            user={user}
          />
          <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {renderContent()}
          </main>
          
          {/* Footer */}
          <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21.58 16.09l-1.09-7.66A3 3 0 0 0 17.54 6H16V5a3 3 0 0 0-6 0v1H8.46a3 3 0 0 0-2.95 2.43L4.42 16.09A3 3 0 0 0 7.34 20h9.32a3 3 0 0 0 2.92-3.91zM12 4a1 1 0 0 1 1 1v1h-2V5a1 1 0 0 1 1-1zm4.34 14H7.34a1 1 0 0 1-.97-1.3l1.09-7.66A1 1 0 0 1 8.46 8h7.08a1 1 0 0 1 1 .81l1.09 7.66a1 1 0 0 1-.97 1.3z"/>
                    </svg>
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    © 2025 LOOTORY. All rights reserved.
                  </span>
                </div>
                <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                  <button
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center space-x-1"
                    onClick={() => {
                      window.location.href = 'mailto:info@lootory.gg?subject=LOOTORY Support&body=Hello LOOTORY Team,';
                    }}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                    <span>info@lootory.gg</span>
                  </button>
                  <button
                    className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center space-x-1"
                    onClick={() => {
                      window.location.href = 'mailto:partnership@lootory.gg?subject=Partnership Inquiry&body=Hello LOOTORY Partnership Team,';
                    }}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                    </svg>
                    <span>partnership@lootory.gg</span>
                  </button>
                  <button
                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-xs opacity-50 hover:opacity-100"
                    onClick={() => setShowSEODebugger(true)}
                    title="SEO Debugger (Development)"
                  >
                    SEO
                  </button>
                </div>
              </div>
            </div>
          </footer>
          
          <Toaster />
        </div>
      )}
      
      {/* SEO Debugger */}
      <SEODebugger 
        isOpen={showSEODebugger} 
        onClose={() => setShowSEODebugger(false)} 
      />
        </NotificationsProvider>
      </GitHubProvider>
    </ThemeProvider>
  );
}
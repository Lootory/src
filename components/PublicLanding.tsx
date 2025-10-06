import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface PublicLandingProps {
  onShowAuth: () => void;
}

export function PublicLanding({ onShowAuth }: PublicLandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mb-8 mx-auto">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21.58 16.09l-1.09-7.66A3 3 0 0 0 17.54 6H16V5a3 3 0 0 0-6 0v1H8.46a3 3 0 0 0-2.95 2.43L4.42 16.09A3 3 0 0 0 7.34 20h9.32a3 3 0 0 0 2.92-3.91zM12 4a1 1 0 0 1 1 1v1h-2V5a1 1 0 0 1 1-1zm4.34 14H7.34a1 1 0 0 1-.97-1.3l1.09-7.66A1 1 0 0 1 8.46 8h7.08a1 1 0 0 1 1 .81l1.09 7.66a1 1 0 0 1-.97 1.3z"/>
              </svg>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6">
              LOOTORY
            </h1>
            
            <h2 className="text-2xl lg:text-3xl text-white mb-6">
              The Ultimate Gaming Assets Trading Platform
            </h2>
            
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Trade gaming assets, skins, NFTs, and game currencies from both Web3 and Web2 games. 
              Secure P2P trading with LTRY token rewards, staking, and community governance.
            </p>
            
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button 
                onClick={onShowAuth}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 text-lg"
              >
                Start Trading Now
              </Button>
              <Button 
                variant="outline" 
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3 text-lg"
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-16 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Why Choose LOOTORY?
            </h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the future of gaming asset trading with our comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* P2P Trading */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <CardTitle className="text-white">Secure P2P Trading</CardTitle>
                <CardDescription className="text-gray-300">
                  Direct peer-to-peer trading with escrow protection and fraud prevention
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Multi-Game Support */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                  </svg>
                </div>
                <CardTitle className="text-white">Multi-Game Support</CardTitle>
                <CardDescription className="text-gray-300">
                  Trade assets from both Web3 and Web2 games in one unified platform
                </CardDescription>
              </CardHeader>
            </Card>

            {/* LTRY Token */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <CardTitle className="text-white">LTRY Token Benefits</CardTitle>
                <CardDescription className="text-gray-300">
                  50% commission reduction, staking rewards up to 15.8% APY, and governance rights
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Staking */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <CardTitle className="text-white">Staking Rewards</CardTitle>
                <CardDescription className="text-gray-300">
                  Multiple staking pools with competitive APY rates and flexible terms
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Governance */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                </div>
                <CardTitle className="text-white">Community Governance</CardTitle>
                <CardDescription className="text-gray-300">
                  Vote on platform features, game listings, and community proposals
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Security */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <CardTitle className="text-white">Enterprise Security</CardTitle>
                <CardDescription className="text-gray-300">
                  Advanced security measures, fraud detection, and asset protection
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>

      {/* Supported Currencies */}
      <div className="py-16 bg-black/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Supported Currencies
            </h3>
            <p className="text-gray-300">
              Trade with multiple currencies and maximize your profits
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'LTRY', color: 'purple' },
              { name: 'BTC', color: 'orange' },
              { name: 'ETH', color: 'blue' },
              { name: 'USD', color: 'green' },
              { name: 'EUR', color: 'indigo' }
            ].map((currency) => (
              <Badge 
                key={currency.name}
                variant="secondary" 
                className={`bg-${currency.color}-500/20 text-${currency.color}-400 border-${currency.color}-500/30 px-4 py-2 text-lg`}
              >
                {currency.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-white mb-6">
            Ready to Start Trading?
          </h3>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of gamers already trading on LOOTORY. Start your journey today!
          </p>
          <Button 
            onClick={onShowAuth}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-12 py-4 text-xl"
          >
            Get Started Now
          </Button>
        </div>
      </div>
    </div>
  );
}
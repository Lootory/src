import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Wallet, TrendingUp, ArrowUpCircle, ArrowDownCircle, Activity, Gamepad2 } from "lucide-react";

interface DashboardProps {
  onNavigateToWallet?: () => void;
}

export function Dashboard({ onNavigateToWallet }: DashboardProps) {
  return (
    <div className="p-4 space-y-6">
      {/* Top Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
          <CardContent className="p-4">
            <p className="text-sm opacity-80">Portfolio Value</p>
            <h2 className="text-2xl font-bold">$12,847.50</h2>
            <p className="text-green-300 text-sm">+12.3%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm opacity-70">Active Trades</p>
            <h2 className="text-2xl font-bold">23</h2>
            <p className="text-green-500 text-sm">+2</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm opacity-70">Wallet Balance</p>
              <Wallet className="h-4 w-4 text-gray-500" />
            </div>
            <h2 className="text-2xl font-bold">$8,420.15</h2>
            <p className="text-green-500 text-sm">+5.7% today</p>
            <div className="mt-2 flex gap-2">
              <Button 
                size="sm" 
                className="bg-green-500 hover:bg-green-600 text-white"
                onClick={onNavigateToWallet}
              >
                <ArrowUpCircle className="h-4 w-4 mr-1"/>
                Deposit
              </Button>
              <Button 
                size="sm" 
                variant="outline"
                onClick={onNavigateToWallet}
              >
                <ArrowDownCircle className="h-4 w-4 mr-1"/>
                Withdraw
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm opacity-70">Commission Saved</p>
            <h2 className="text-2xl font-bold">$127.80</h2>
            <p className="text-green-500 text-sm">This month</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trades */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Recent Trades</h3>
            <Button size="sm" variant="outline">View All</Button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium">AK-47 Redline</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">CS2 • Weapon Skin</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">$45.20</p>
                <span className="text-green-600 text-xs">Completed</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium">Rare Glider NFT</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Fortnite • NFT</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">$89.00</p>
                <span className="text-yellow-600 text-xs">Pending</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trending Games */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="h-5 w-5 text-indigo-500"/>
            <h3 className="text-lg font-semibold">Trending Games</h3>
          </div>
          <div className="space-y-3">
            {[
              {name:"Counter-Strike 2", vol:"$2.4M", change:"+15.2%"}, 
              {name:"Fortnite", vol:"$1.8M", change:"+8.7%"}, 
              {name:"Valorant", vol:"$1.2M", change:"-3.1%"}, 
              {name:"Dota 2", vol:"$890K", change:"+12.4%"}
            ].map((game, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="h-4 w-4 text-gray-500"/>
                  <p className="font-medium">{game.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">24h {game.vol}</p>
                  <p className={game.change.startsWith("-") ? "text-red-500 text-sm" : "text-green-500 text-sm"}>{game.change}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
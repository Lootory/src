import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { 
  Lock, 
  Unlock, 
  TrendingUp, 
  Calendar, 
  DollarSign,
  Info,
  Clock,
  Star
} from 'lucide-react';

import { stakingData, stakingPools, stakingHistory } from '../data/stakingData';
import { calculateRewards } from '../utils/stakingUtils';

export function Staking() {
  const [stakeAmount, setStakeAmount] = useState('');
  const [stakingPeriod, setStakingPeriod] = useState([90]);
  const [unstakeAmount, setUnstakeAmount] = useState('');

  return (
    <div className="space-y-6">
      {/* Staking Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
            <Lock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stakingData.totalStaked.toLocaleString()} LTRY</div>
            <p className="text-xs text-muted-foreground">≈ ${(stakingData.totalStaked * 0.45).toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+{stakingData.totalEarned} LTRY</div>
            <p className="text-xs text-muted-foreground">≈ +${(stakingData.totalEarned * 0.45).toFixed(2)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current APY</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stakingData.currentAPY}%</div>
            <p className="text-xs text-green-600">+2.1% this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Reward</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stakingData.nextReward} LTRY</div>
            <p className="text-xs text-muted-foreground">in {stakingData.timeToReward}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stake LTRY */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lock className="w-5 h-5" />
              <span>Stake LTRY</span>
            </CardTitle>
            <CardDescription>
              Stake your LTRY tokens to earn rewards and unlock platform benefits
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Amount to Stake</label>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  className="pr-16"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                  LTRY
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Available: {stakingData.availableBalance} LTRY</span>
                <button 
                  className="text-primary hover:underline"
                  onClick={() => setStakeAmount(stakingData.availableBalance.toString())}
                >
                  Max
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Staking Period: {stakingPeriod[0]} days
              </label>
              <Slider
                value={stakingPeriod}
                onValueChange={setStakingPeriod}
                max={365}
                min={0}
                step={30}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Flexible</span>
                <span>30d</span>
                <span>90d</span>
                <span>180d</span>
                <span>365d</span>
              </div>
            </div>

            {stakeAmount && (
              <div className="bg-accent p-4 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm">Estimated Rewards</span>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="text-lg font-bold text-green-600">
                  +{calculateRewards(stakeAmount, stakingPeriod)} LTRY
                </div>
                <p className="text-xs text-muted-foreground">
                  For {stakingPeriod[0]} days at {stakingPeriod[0] >= 365 ? '15.8' : stakingPeriod[0] >= 90 ? '12.5' : stakingPeriod[0] >= 30 ? '10.2' : '8.5'}% APY
                </p>
              </div>
            )}

            <Button className="w-full" disabled={!stakeAmount}>
              <Lock className="w-4 h-4 mr-2" />
              Stake LTRY
            </Button>
          </CardContent>
        </Card>

        {/* Unstake LTRY */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Unlock className="w-5 h-5" />
              <span>Unstake LTRY</span>
            </CardTitle>
            <CardDescription>
              Withdraw your staked tokens (some pools may have lock periods)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Amount to Unstake</label>
              <div className="relative">
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={unstakeAmount}
                  onChange={(e) => setUnstakeAmount(e.target.value)}
                  className="pr-16"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                  LTRY
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Staked: {stakingData.totalStaked} LTRY</span>
                <button 
                  className="text-primary hover:underline"
                  onClick={() => setUnstakeAmount(stakingData.totalStaked.toString())}
                >
                  Max
                </button>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <div className="flex items-start space-x-2">
                <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-yellow-800">Lock Period Notice</p>
                  <p className="text-yellow-700">
                    Some of your staked tokens are in locked pools. Early unstaking may forfeit rewards.
                  </p>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full" disabled={!unstakeAmount}>
              <Unlock className="w-4 h-4 mr-2" />
              Unstake LTRY
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Staking Pools */}
      <Card>
        <CardHeader>
          <CardTitle>Staking Pools</CardTitle>
          <CardDescription>Choose the best staking option for your strategy</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stakingPools.map((pool, index) => (
              <Card key={index} className={`relative ${pool.popular ? 'ring-2 ring-primary' : ''}`}>
                {pool.popular && (
                  <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-primary">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{pool.name}</CardTitle>
                  <div className="text-2xl font-bold text-green-600">{pool.apy}</div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Period:</span>
                      <span>{pool.period}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Min Stake:</span>
                      <span>{pool.minStake} LTRY</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Staked:</span>
                      <span>{pool.totalStaked}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{pool.description}</p>
                  <Button 
                    variant={pool.popular ? 'default' : 'outline'} 
                    size="sm" 
                    className="w-full"
                  >
                    Select Pool
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Staking History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your staking and reward history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stakingHistory.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'Reward' ? 'bg-green-100 text-green-600' :
                    activity.type === 'Stake' ? 'bg-blue-100 text-blue-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {activity.type === 'Reward' ? <TrendingUp className="w-4 h-4" /> :
                     activity.type === 'Stake' ? <Lock className="w-4 h-4" /> :
                     <Unlock className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="font-medium">{activity.type}</p>
                    <p className="text-sm text-muted-foreground">{activity.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    activity.type === 'Reward' ? 'text-green-600' : ''
                  }`}>
                    {activity.amount}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {activity.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4">
            View Full History
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
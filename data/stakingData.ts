export const stakingData = {
  totalStaked: 1247,
  availableBalance: 823,
  totalEarned: 89.45,
  currentAPY: 12.5,
  nextReward: 2.8,
  timeToReward: '6h 23m'
};

export const stakingPools = [
  {
    name: "Flexible Staking",
    apy: "8.5%",
    period: "No lock",
    minStake: 10,
    totalStaked: "2.4M LTRY",
    description: "Unstake anytime with base rewards"
  },
  {
    name: "30 Day Lock",
    apy: "10.2%",
    period: "30 days",
    minStake: 50,
    totalStaked: "1.8M LTRY", 
    description: "Higher rewards with short commitment"
  },
  {
    name: "90 Day Lock",
    apy: "12.5%",
    period: "90 days",
    minStake: 100,
    totalStaked: "3.2M LTRY",
    description: "Best balance of rewards and flexibility",
    popular: true
  },
  {
    name: "365 Day Lock",
    apy: "15.8%",
    period: "1 year",
    minStake: 500,
    totalStaked: "1.1M LTRY",
    description: "Maximum rewards for long-term holders"
  }
];

export const stakingHistory = [
  {
    type: "Reward",
    amount: "+2.8 LTRY",
    date: "2 hours ago",
    status: "completed"
  },
  {
    type: "Stake",
    amount: "100 LTRY",
    date: "2 days ago", 
    status: "completed"
  },
  {
    type: "Unstake",
    amount: "50 LTRY",
    date: "5 days ago",
    status: "completed"
  }
];
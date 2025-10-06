export const activeProposals = [
  {
    id: 1,
    type: "Game Listing",
    title: "Add Cyberpunk 2077 to LOOTORY",
    description: "Community proposal to add Cyberpunk 2077 items and collectibles to the trading platform. This includes weapon skins, character items, and in-game currency EDDIES for P2P trading.",
    proposer: "CyberTrader99",
    votingPower: 15420,
    timeLeft: "3 days",
    yesVotes: 8945,
    noVotes: 2134,
    totalVotes: 11079,
    minVotes: 15000,
    status: "active",
    game: "Cyberpunk 2077",
    icon: "🎮"
  },
  {
    id: 2,
    type: "Cryptocurrency",
    title: "Add MATIC Support for Trading",
    description: "Proposal to add Polygon (MATIC) as a supported cryptocurrency for trading game currencies and purchasing items. This would reduce gas fees and improve transaction speed.",
    proposer: "DeFiGamer",
    votingPower: 23890,
    timeLeft: "5 days",
    yesVotes: 12456,
    noVotes: 1879,
    totalVotes: 14335,
    minVotes: 20000,
    status: "active",
    currency: "MATIC",
    icon: "💰"
  },
  {
    id: 3,
    type: "Game Listing",
    title: "List Genshin Impact Assets",
    description: "Proposal to add Genshin Impact to the platform, including character artifacts, weapons, and PRIMOGEMS currency trading. One of the most requested games by the community.",
    proposer: "GenshinWhale",
    votingPower: 18750,
    timeLeft: "1 day",
    yesVotes: 16234,
    noVotes: 3456,
    totalVotes: 19690,
    minVotes: 25000,
    status: "active",
    game: "Genshin Impact",
    icon: "🎮"
  },
  {
    id: 4,
    type: "Cryptocurrency",
    title: "Support Solana (SOL) Integration",
    description: "Community proposal to integrate Solana blockchain support for faster and cheaper transactions. This would enable trading of SOL-based gaming tokens and NFTs.",
    proposer: "SolanaGamer",
    votingPower: 21340,
    timeLeft: "6 days",
    yesVotes: 9876,
    noVotes: 2345,
    totalVotes: 12221,
    minVotes: 18000,
    status: "active",
    currency: "SOL",
    icon: "💰"
  }
];

export const completedProposals = [
  {
    id: 5,
    type: "Game Listing",
    title: "Add Baldur's Gate 3 Items",
    description: "Successfully passed proposal to add BG3 collectibles, character items, and GOLD currency",
    result: "passed",
    yesVotes: 18945,
    noVotes: 4232,
    totalVotes: 23177,
    completedDate: "2024-01-15",
    game: "Baldur's Gate 3",
    icon: "🎮"
  },
  {
    id: 6,
    type: "Cryptocurrency", 
    title: "Add Ethereum (ETH) Support",
    description: "Proposal to add ETH as primary trading currency - successfully implemented",
    result: "passed",
    yesVotes: 24234,
    noVotes: 5678,
    totalVotes: 29912,
    completedDate: "2024-01-10",
    currency: "ETH",
    icon: "💰"
  },
  {
    id: 7,
    type: "Game Listing",
    title: "List Counter-Strike 2 Skins",
    description: "Add CS2 weapon skins and cases to the marketplace",
    result: "passed",
    yesVotes: 21456,
    noVotes: 6789,
    totalVotes: 28245,
    completedDate: "2024-01-05",
    game: "Counter-Strike 2",
    icon: "🎮"
  },
  {
    id: 8,
    type: "Cryptocurrency",
    title: "Support BNB Chain Integration",
    description: "Failed proposal to add Binance Smart Chain support",
    result: "failed",
    yesVotes: 8234,
    noVotes: 15678,
    totalVotes: 23912,
    completedDate: "2024-01-08",
    currency: "BNB",
    icon: "💰"
  }
];

export const userVotingStats = {
  totalVotingPower: 1247,
  votesParticipated: 12,
  successfulVotes: 8,
  rewardsEarned: 45.2
};

export const governanceStats = {
  totalProposals: 12,
  activeProposals: 4,
  gamesListed: 8,
  currenciesSupported: 5,
  totalVoters: 2847,
  avgParticipation: 68.5
};
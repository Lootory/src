export const calculateRewards = (stakeAmount: string, stakingPeriod: number[]) => {
  const amount = parseFloat(stakeAmount) || 0;
  const days = stakingPeriod[0];
  const apy = days >= 365 ? 15.8 : days >= 90 ? 12.5 : days >= 30 ? 10.2 : 8.5;
  const dailyRate = apy / 365 / 100;
  return (amount * dailyRate * days).toFixed(2);
};
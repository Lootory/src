import { Gamepad2, Coins, Vote } from 'lucide-react';

export const getProposalIcon = (type: string) => {
  switch (type) {
    case 'Game Listing':
      return Gamepad2;
    case 'Cryptocurrency':
      return Coins;
    default:
      return Vote;
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-blue-500';
    case 'passed':
      return 'bg-green-500';
    case 'failed':
      return 'bg-red-500';
    default:
      return 'bg-gray-500';
  }
};
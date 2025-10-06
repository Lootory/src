export const getRarityColor = (rarity: string) => {
  const colors: { [key: string]: string } = {
    'Common': 'bg-gray-500',
    'Uncommon': 'bg-green-500',
    'Rare': 'bg-blue-500',
    'Epic': 'bg-purple-500',
    'Legendary': 'bg-orange-500',
    'Classified': 'bg-pink-500',
    'Ultra Rare': 'bg-red-500',
    'Arcana': 'bg-yellow-500',
    'Covert': 'bg-red-500',
    'Heirloom': 'bg-gradient-to-r from-purple-500 to-pink-500',
    'Currency': 'bg-amber-500'
  };
  return colors[rarity] || 'bg-gray-500';
};
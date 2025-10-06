export interface Notification {
  id: string;
  type: 'system' | 'news' | 'trade';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority?: 'high' | 'medium' | 'low';
  icon?: string;
  actionUrl?: string;
}

export const notificationsData: Notification[] = [
  // System Notifications
  {
    id: 'sys-001',
    type: 'system',
    title: 'Security Update',
    message: 'Your account security has been enhanced with 2FA verification.',
    timestamp: '2 minutes ago',
    isRead: false,
    priority: 'high',
    icon: '🔒'
  },
  {
    id: 'sys-002',
    type: 'system',
    title: 'Maintenance Complete',
    message: 'Platform maintenance completed successfully. All features restored.',
    timestamp: '1 hour ago',
    isRead: true,
    priority: 'medium',
    icon: '🔧'
  },
  {
    id: 'sys-003',
    type: 'system',
    title: 'New Game Added',
    message: 'Valorant has been added to the supported games list!',
    timestamp: '3 hours ago',
    isRead: false,
    priority: 'medium',
    icon: '🎮'
  },

  // News Notifications
  {
    id: 'news-001',
    type: 'news',
    title: 'LTRY Token Update',
    message: 'New staking rewards program launches with 15.8% APY for premium tier.',
    timestamp: '30 minutes ago',
    isRead: false,
    priority: 'high',
    icon: '💰'
  },
  {
    id: 'news-002',
    type: 'news',
    title: 'Community Vote Results',
    message: 'The community has voted to add Ethereum support for cross-chain trading.',
    timestamp: '2 hours ago',
    isRead: true,
    priority: 'medium',
    icon: '🗳️'
  },
  {
    id: 'news-003',
    type: 'news',
    title: 'Market Analysis',
    message: 'CS2 skin prices are trending upward this week. Dragon Lore AWP +15%.',
    timestamp: '4 hours ago',
    isRead: false,
    priority: 'medium',
    icon: '📈'
  },
  {
    id: 'news-004',
    type: 'news',
    title: 'Partnership Announcement',
    message: 'LOOTORY partners with Steam Market for seamless item integration.',
    timestamp: '1 day ago',
    isRead: true,
    priority: 'low',
    icon: '🤝'
  },

  // Trade History Notifications
  {
    id: 'trade-001',
    type: 'trade',
    title: 'Trade Completed',
    message: 'Your AK-47 Redline was successfully sold for $28.50.',
    timestamp: '15 minutes ago',
    isRead: false,
    priority: 'high',
    icon: '✅'
  },
  {
    id: 'trade-002',
    type: 'trade',
    title: 'Offer Received',
    message: 'New offer for your Butterfly Knife | Fade: $450.00',
    timestamp: '45 minutes ago',
    isRead: false,
    priority: 'medium',
    icon: '📩'
  },
  {
    id: 'trade-003',
    type: 'trade',
    title: 'Payment Received',
    message: 'Payment of $156.75 has been credited to your wallet.',
    timestamp: '1 hour ago',
    isRead: true,
    priority: 'high',
    icon: '💳'
  },
  {
    id: 'trade-004',
    type: 'trade',
    title: 'Item Listed',
    message: 'Your M4A4 Howl has been successfully listed for $890.00.',
    timestamp: '2 hours ago',
    isRead: true,
    priority: 'low',
    icon: '📝'
  },
  {
    id: 'trade-005',
    type: 'trade',
    title: 'Trade Request',
    message: 'ProGamer_2024 wants to trade their AWP | Lightning Strike.',
    timestamp: '3 hours ago',
    isRead: false,
    priority: 'medium',
    icon: '🔄'
  },
  {
    id: 'trade-006',
    type: 'trade',
    title: 'Escrow Released',
    message: 'Escrow for Karambit | Tiger Tooth trade has been released.',
    timestamp: '5 hours ago',
    isRead: true,
    priority: 'medium',
    icon: '🔓'
  }
];

export const getNotificationsByType = (type: 'system' | 'news' | 'trade') => {
  return notificationsData.filter(notification => notification.type === type);
};

export const getUnreadCount = () => {
  return notificationsData.filter(notification => !notification.isRead).length;
};

export const getUnreadCountByType = (type: 'system' | 'news' | 'trade') => {
  return notificationsData.filter(notification => notification.type === type && !notification.isRead).length;
};
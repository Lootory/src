import { createContext, useContext, useState, ReactNode } from 'react';
import { notificationsData, type Notification } from '../data/notificationsData';

interface NotificationsContextType {
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  markAsRead: (id: string) => void;
  markAllAsRead: (type?: 'system' | 'news' | 'trade') => void;
  deleteNotifications: (notificationIds: string[]) => void;
  getUnreadCount: () => number;
  getUnreadCountByType: (type: 'system' | 'news' | 'trade') => number;
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState(notificationsData);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = (type?: 'system' | 'news' | 'trade') => {
    setNotifications(prev => 
      prev.map(notification => 
        !type || notification.type === type
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const deleteNotifications = (notificationIds: string[]) => {
    setNotifications(prev => 
      prev.filter(notification => !notificationIds.includes(notification.id))
    );
  };

  const getUnreadCount = () => {
    return notifications.filter(n => !n.isRead).length;
  };

  const getUnreadCountByType = (type: 'system' | 'news' | 'trade') => {
    return notifications.filter(n => n.type === type && !n.isRead).length;
  };

  const value = {
    notifications,
    setNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotifications,
    getUnreadCount,
    getUnreadCountByType
  };

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationsContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationsProvider');
  }
  return context;
}
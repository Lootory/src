import { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { 
  Bell, 
  Settings, 
  Newspaper, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  ExternalLink,
  Trash2
} from 'lucide-react';
import { type Notification } from '../data/notificationsData';
import { useNotifications } from '../utils/notificationsContext';

interface NotificationsPanelProps {
  onClose?: () => void;
  onNavigateToAllNotifications?: () => void;
}

export function NotificationsPanel({ onClose, onNavigateToAllNotifications }: NotificationsPanelProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  
  const { 
    notifications, 
    markAsRead: contextMarkAsRead, 
    markAllAsRead: contextMarkAllAsRead, 
    deleteNotifications: contextDeleteNotifications 
  } = useNotifications();

  const markAsRead = (id: string) => {
    contextMarkAsRead(id);
  };

  const markAllAsRead = (type?: 'system' | 'news' | 'trade') => {
    contextMarkAllAsRead(type);
  };

  const deleteNotifications = (notificationIds: string[]) => {
    contextDeleteNotifications(notificationIds);
    setSelectedNotifications(prev => 
      prev.filter(id => !notificationIds.includes(id))
    );
  };

  const toggleNotificationSelection = (notificationId: string) => {
    setSelectedNotifications(prev => 
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const toggleSelectAll = () => {
    const currentFilteredNotifications = filteredNotifications;
    const allCurrentSelected = currentFilteredNotifications.every(n => 
      selectedNotifications.includes(n.id)
    );
    
    if (allCurrentSelected) {
      // Deselect all current notifications
      setSelectedNotifications(prev => 
        prev.filter(id => !currentFilteredNotifications.some(n => n.id === id))
      );
    } else {
      // Select all current notifications
      const currentIds = currentFilteredNotifications.map(n => n.id);
      setSelectedNotifications(prev => 
        [...new Set([...prev, ...currentIds])]
      );
    }
  };

  const deleteSelectedNotifications = () => {
    if (selectedNotifications.length > 0) {
      deleteNotifications(selectedNotifications);
    }
  };

  const filteredNotifications = activeTab === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === activeTab);

  // Calculate unread counts from current notifications state
  const systemCount = notifications.filter(n => n.type === 'system' && !n.isRead).length;
  const newsCount = notifications.filter(n => n.type === 'news' && !n.isRead).length;
  const tradeCount = notifications.filter(n => n.type === 'trade' && !n.isRead).length;

  // Check if all current filtered notifications are selected
  const allCurrentSelected = filteredNotifications.length > 0 && 
    filteredNotifications.every(n => selectedNotifications.includes(n.id));
  const someCurrentSelected = filteredNotifications.some(n => selectedNotifications.includes(n.id));

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'system': return <Settings className="w-4 h-4" />;
      case 'news': return <Newspaper className="w-4 h-4" />;
      case 'trade': return <TrendingUp className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getTabCount = (tab: string) => {
    switch (tab) {
      case 'system': return systemCount;
      case 'news': return newsCount;
      case 'trade': return tradeCount;
      default: return systemCount + newsCount + tradeCount;
    }
  };

  const NotificationItem = ({ notification }: { notification: Notification }) => {
    const isSelected = selectedNotifications.includes(notification.id);
    
    return (
      <div 
        className={`p-4 border-b border-border hover:bg-accent/50 transition-colors ${
          !notification.isRead ? 'bg-accent/20' : ''
        } ${isSelected ? 'bg-primary/5 border-l-2 border-l-primary' : ''}`}
      >
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-1 flex items-center space-x-2">
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => toggleNotificationSelection(notification.id)}
              className="w-4 h-4"
            />
            <div 
              className="cursor-pointer" 
              onClick={() => markAsRead(notification.id)}
            >
              {notification.icon ? (
                <span className="text-lg">{notification.icon}</span>
              ) : (
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  notification.type === 'system' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' :
                  notification.type === 'news' ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' :
                  'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400'
                }`}>
                  {getTabIcon(notification.type)}
                </div>
              )}
            </div>
          </div>
          
          <div 
            className="flex-1 min-w-0 cursor-pointer" 
            onClick={() => markAsRead(notification.id)}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-sm truncate">
                {notification.title}
              </h4>
              <div className="flex items-center space-x-2 flex-shrink-0">
                {notification.priority === 'high' && (
                  <Badge variant="destructive" className="text-xs px-1 py-0">High</Badge>
                )}
                {!notification.isRead && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
              {notification.message}
            </p>
            
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {notification.timestamp}
              </span>
              {notification.actionUrl && (
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-96 bg-background border border-border rounded-lg shadow-lg">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="font-semibold text-lg">Notifications</h3>
            {filteredNotifications.length > 0 && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={allCurrentSelected}
                  onCheckedChange={toggleSelectAll}
                  className="w-4 h-4"
                  {...(someCurrentSelected && !allCurrentSelected ? { 'data-state': 'indeterminate' } : {})}
                />
                <span className="text-sm text-muted-foreground">
                  Select all
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            {selectedNotifications.length > 0 ? (
              <>
                <span className="text-xs text-muted-foreground">
                  {selectedNotifications.length} selected
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={deleteSelectedNotifications}
                  className="text-xs text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => markAllAsRead()}
                  className="text-xs"
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Mark all read
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="px-4 pt-2">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" className="relative">
              <Bell className="w-4 h-4 mr-1" />
              All
              {(systemCount + newsCount + tradeCount) > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {systemCount + newsCount + tradeCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="system" className="relative">
              <Settings className="w-4 h-4 mr-1" />
              System
              {systemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {systemCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="news" className="relative">
              <Newspaper className="w-4 h-4 mr-1" />
              News
              {newsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {newsCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="trade" className="relative">
              <TrendingUp className="w-4 h-4 mr-1" />
              Trades
              {tradeCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {tradeCount}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Content */}
        <div className="p-0">
          <TabsContent value="all" className="m-0">
            <ScrollArea className="h-96">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Bell className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No notifications</p>
                </div>
              ) : (
                <div>
                  {filteredNotifications.map((notification) => (
                    <NotificationItem key={notification.id} notification={notification} />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="system" className="m-0">
            <ScrollArea className="h-96">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No system notifications</p>
                </div>
              ) : (
                <div>
                  {filteredNotifications.map((notification) => (
                    <NotificationItem key={notification.id} notification={notification} />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="news" className="m-0">
            <ScrollArea className="h-96">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Newspaper className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No news updates</p>
                </div>
              ) : (
                <div>
                  {filteredNotifications.map((notification) => (
                    <NotificationItem key={notification.id} notification={notification} />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="trade" className="m-0">
            <ScrollArea className="h-96">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No trade notifications</p>
                </div>
              ) : (
                <div>
                  {filteredNotifications.map((notification) => (
                    <NotificationItem key={notification.id} notification={notification} />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </div>
      </Tabs>

      {/* Footer */}
      <div className="p-3 border-t border-border">
        <Button 
          variant="outline" 
          className="w-full text-sm"
          onClick={onNavigateToAllNotifications}
        >
          View All Notifications
        </Button>
      </div>
    </div>
  );
}
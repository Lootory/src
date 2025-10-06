import { useState } from 'react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { 
  Bell, 
  Settings, 
  Newspaper, 
  TrendingUp, 
  CheckCircle, 
  Clock,
  ExternalLink,
  MoreHorizontal,
  Filter,
  Search,
  ArrowLeft,
  Calendar,
  Trash2
} from 'lucide-react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { type Notification } from '../data/notificationsData';
import { useNotifications } from '../utils/notificationsContext';

interface AllNotificationsProps {
  onBack?: () => void;
}

export function AllNotifications({ onBack }: AllNotificationsProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [filterBy, setFilterBy] = useState('all');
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

  // Filter and sort notifications
  let filteredNotifications = notifications;

  // Filter by tab
  if (activeTab !== 'all') {
    filteredNotifications = filteredNotifications.filter(n => n.type === activeTab);
  }

  // Filter by read status
  if (filterBy === 'unread') {
    filteredNotifications = filteredNotifications.filter(n => !n.isRead);
  } else if (filterBy === 'read') {
    filteredNotifications = filteredNotifications.filter(n => n.isRead);
  }

  // Filter by search query
  if (searchQuery) {
    filteredNotifications = filteredNotifications.filter(n => 
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Sort notifications
  filteredNotifications = [...filteredNotifications].sort((a, b) => {
    if (sortBy === 'newest') {
      // Simple timestamp sorting (in a real app, you'd parse the actual dates)
      return a.id.localeCompare(b.id);
    } else if (sortBy === 'oldest') {
      return b.id.localeCompare(a.id);
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return (priorityOrder[b.priority || 'low'] || 1) - (priorityOrder[a.priority || 'low'] || 1);
    }
    return 0;
  });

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

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'system': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400';
      case 'news': return 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400';
      case 'trade': return 'bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400';
      default: return 'bg-gray-100 text-gray-600 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const DetailedNotificationItem = ({ notification }: { notification: Notification }) => {
    const isSelected = selectedNotifications.includes(notification.id);
    
    return (
      <Card className={`mb-4 transition-all hover:shadow-md ${
        !notification.isRead ? 'ring-2 ring-primary/20 bg-accent/10' : ''
      } ${isSelected ? 'ring-2 ring-primary border-primary' : ''}`}>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1 flex items-center space-x-2">
                <Checkbox
                  checked={isSelected}
                  onCheckedChange={() => toggleNotificationSelection(notification.id)}
                  className="w-4 h-4"
                />
                <div>
                  {notification.icon ? (
                    <span className="text-2xl">{notification.icon}</span>
                  ) : (
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getTypeColor(notification.type)}`}>
                      {getTabIcon(notification.type)}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <CardTitle className="text-lg">{notification.title}</CardTitle>
                  {!notification.isRead && (
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  )}
                </div>
                <div className="flex items-center space-x-2 mb-2">
                  <Badge variant="outline" className={getTypeColor(notification.type)}>
                    {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                  </Badge>
                  {notification.priority && (
                    <Badge variant="secondary" className={`${getPriorityColor(notification.priority)} text-white`}>
                      {notification.priority.toUpperCase()}
                    </Badge>
                  )}
                  <span className="text-sm text-muted-foreground flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {notification.timestamp}
                  </span>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="pt-0">
          <CardDescription className="text-base mb-4 leading-relaxed">
            {notification.message}
          </CardDescription>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {!notification.isRead && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => markAsRead(notification.id)}
                >
                  <CheckCircle className="w-4 h-4 mr-1" />
                  Mark as Read
                </Button>
              )}
              {notification.actionUrl && (
                <Button variant="default" size="sm">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Take Action
                </Button>
              )}
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => deleteNotifications([notification.id])}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
            <div className="text-xs text-muted-foreground flex items-center">
              <Calendar className="w-3 h-3 mr-1" />
              ID: {notification.id}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">All Notifications</h1>
            <p className="text-muted-foreground">
              Manage and view all your notifications in one place
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {selectedNotifications.length > 0 ? (
            <>
              <span className="text-sm text-muted-foreground">
                {selectedNotifications.length} selected
              </span>
              <Button
                variant="outline"
                onClick={deleteSelectedNotifications}
                className="flex items-center space-x-2 text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Selected</span>
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              onClick={() => markAllAsRead()}
              className="flex items-center space-x-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Mark All Read</span>
            </Button>
          )}
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 bg-card p-4 rounded-lg border">
        <div className="flex items-center space-x-3">
          {filteredNotifications.length > 0 && (
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={allCurrentSelected}
                onCheckedChange={toggleSelectAll}
                className="w-4 h-4"
                {...(someCurrentSelected && !allCurrentSelected ? { 'data-state': 'indeterminate' } : {})}
              />
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                Select all visible
              </span>
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="priority">By Priority</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterBy} onValueChange={setFilterBy}>
          <SelectTrigger className="w-[150px]">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="unread">Unread Only</SelectItem>
            <SelectItem value="read">Read Only</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabs and Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="bg-card p-4 rounded-t-lg border border-b-0">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" className="relative">
              <Bell className="w-4 h-4 mr-1" />
              All ({notifications.length})
              {(systemCount + newsCount + tradeCount) > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {systemCount + newsCount + tradeCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="system" className="relative">
              <Settings className="w-4 h-4 mr-1" />
              System ({notifications.filter(n => n.type === 'system').length})
              {systemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {systemCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="news" className="relative">
              <Newspaper className="w-4 h-4 mr-1" />
              News ({notifications.filter(n => n.type === 'news').length})
              {newsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {newsCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="trade" className="relative">
              <TrendingUp className="w-4 h-4 mr-1" />
              Trades ({notifications.filter(n => n.type === 'trade').length})
              {tradeCount > 0 && (
                <Badge className="absolute -top-2 -right-2 w-5 h-5 p-0 flex items-center justify-center text-xs">
                  {tradeCount}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="bg-card rounded-b-lg border">
          {['all', 'system', 'news', 'trade'].map(tab => (
            <TabsContent key={tab} value={tab} className="m-0 p-6">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-12">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${getTypeColor(tab === 'all' ? 'system' : tab)}`}>
                    {getTabIcon(tab)}
                  </div>
                  <h3 className="text-lg font-medium mb-2">
                    {searchQuery ? 'No matching notifications' : 
                     filterBy === 'unread' ? 'No unread notifications' :
                     filterBy === 'read' ? 'No read notifications' : 
                     `No ${tab === 'all' ? '' : tab + ' '}notifications`}
                  </h3>
                  <p className="text-muted-foreground">
                    {searchQuery ? 'Try adjusting your search terms' : 
                     filterBy === 'unread' ? 'All notifications have been read' :
                     'Notifications will appear here as they arrive'}
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-4">
                    {filteredNotifications.map((notification) => (
                      <DetailedNotificationItem key={notification.id} notification={notification} />
                    ))}
                  </div>
                </ScrollArea>
              )}
            </TabsContent>
          ))}
        </div>
      </Tabs>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{notifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-primary rounded-full" />
              <div>
                <p className="text-sm text-muted-foreground">Unread</p>
                <p className="text-2xl font-bold">{systemCount + newsCount + tradeCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 bg-blue-500 rounded-full" />
              <div>
                <p className="text-sm text-muted-foreground">Selected</p>
                <p className="text-2xl font-bold">{selectedNotifications.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Read</p>
                <p className="text-2xl font-bold">{notifications.filter(n => n.isRead).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
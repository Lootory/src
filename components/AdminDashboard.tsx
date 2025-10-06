import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Progress } from './ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  Activity, 
  DollarSign,
  Eye,
  Ban,
  Check,
  X,
  Search,
  Filter,
  Download,
  RefreshCw,
  MessageSquare,
  Flag,
  Clock,
  Server,
  Database,
  Cpu,
  HardDrive,
  Wifi
} from 'lucide-react';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for admin dashboard
  const systemMetrics = {
    totalUsers: 15847,
    activeUsers: 3421,
    totalTrades: 892,
    totalVolume: '$2,847,592',
    pendingVerifications: 23,
    flaggedTransactions: 7,
    supportTickets: 12,
    systemUptime: 99.97
  };

  const recentUsers = [
    { id: 1, username: 'CryptoGamer42', email: 'crypto@example.com', status: 'verified', joined: '2024-01-15', trades: 45, volume: '$12,480' },
    { id: 2, username: 'SkinTrader99', email: 'skin@example.com', status: 'pending', joined: '2024-01-14', trades: 2, volume: '$340' },
    { id: 3, username: 'NFTCollector', email: 'nft@example.com', status: 'verified', joined: '2024-01-13', trades: 78, volume: '$34,290' },
    { id: 4, username: 'GameAssetPro', email: 'asset@example.com', status: 'flagged', joined: '2024-01-12', trades: 156, volume: '$89,340' },
    { id: 5, username: 'TradingKing', email: 'king@example.com', status: 'verified', joined: '2024-01-11', trades: 234, volume: '$156,780' }
  ];

  const recentTrades = [
    { id: 'T001', buyer: 'CryptoGamer42', seller: 'SkinMaster', item: 'AK-47 Redline', game: 'CS:GO', amount: '$127.50', status: 'completed', timestamp: '2024-01-15 14:23' },
    { id: 'T002', buyer: 'NFTCollector', seller: 'RareDrops', item: 'Legendary Sword #4521', game: 'Axie Infinity', amount: '$890.00', status: 'escrow', timestamp: '2024-01-15 13:45' },
    { id: 'T003', buyer: 'GameAssetPro', seller: 'CryptoWhale', item: '500 LTRY', game: 'Platform', amount: '$234.80', status: 'pending', timestamp: '2024-01-15 12:12' },
    { id: 'T004', buyer: 'TradingKing', seller: 'ItemDealer', item: 'Butterfly Knife Fade', game: 'CS:GO', amount: '$1,245.00', status: 'disputed', timestamp: '2024-01-15 11:34' }
  ];

  const fraudAlerts = [
    { id: 1, type: 'suspicious_volume', user: 'SuspiciousUser123', description: 'Unusual trading volume spike (+500%)', severity: 'high', timestamp: '2024-01-15 15:30' },
    { id: 2, type: 'duplicate_payment', user: 'MultiAccount99', description: 'Same payment method across multiple accounts', severity: 'medium', timestamp: '2024-01-15 14:15' },
    { id: 3, type: 'price_manipulation', user: 'PriceBot2024', description: 'Potential price manipulation detected', severity: 'high', timestamp: '2024-01-15 13:22' }
  ];

  const systemHealth = {
    cpu: 67,
    memory: 84,
    storage: 45,
    network: 92,
    database: 78
  };

  const trafficData = [
    { time: '00:00', users: 1200, trades: 45 },
    { time: '04:00', users: 800, trades: 23 },
    { time: '08:00', users: 2100, trades: 89 },
    { time: '12:00', users: 3400, trades: 156 },
    { time: '16:00', users: 4200, trades: 234 },
    { time: '20:00', users: 3800, trades: 189 },
  ];

  const gameDistribution = [
    { name: 'CS:GO', value: 45, color: '#8884d8' },
    { name: 'Fortnite', value: 25, color: '#82ca9d' },
    { name: 'Valorant', value: 15, color: '#ffc658' },
    { name: 'Axie Infinity', value: 10, color: '#ff7300' },
    { name: 'Others', value: 5, color: '#8dd1e1' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemMetrics.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemMetrics.activeUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+5% from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trading Volume</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemMetrics.totalVolume}</div>
            <p className="text-xs text-muted-foreground">+23% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{systemMetrics.systemUptime}%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>User Activity & Trading Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#8884d8" name="Active Users" />
                <Line type="monotone" dataKey="trades" stroke="#82ca9d" name="Trades" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Game Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gameDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gameDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
              Pending Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>KYC Verifications</span>
                <Badge variant="secondary">{systemMetrics.pendingVerifications}</Badge>
              </div>
              <div className="flex justify-between">
                <span>Support Tickets</span>
                <Badge variant="secondary">{systemMetrics.supportTickets}</Badge>
              </div>
              <div className="flex justify-between">
                <span>Flagged Transactions</span>
                <Badge variant="destructive">{systemMetrics.flaggedTransactions}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 text-blue-500 mr-2" />
              Fraud Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {fraudAlerts.slice(0, 2).map((alert) => (
                <Alert key={alert.id} className={alert.severity === 'high' ? 'border-red-200' : 'border-yellow-200'}>
                  <AlertDescription className="text-sm">
                    <strong>{alert.user}</strong>: {alert.description}
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 text-green-500 mr-2" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">CPU Usage</span>
                  <span className="text-sm">{systemHealth.cpu}%</span>
                </div>
                <Progress value={systemHealth.cpu} />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Memory</span>
                  <span className="text-sm">{systemHealth.memory}%</span>
                </div>
                <Progress value={systemHealth.memory} />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">Database</span>
                  <span className="text-sm">{systemHealth.database}%</span>
                </div>
                <Progress value={systemHealth.database} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Users</SelectItem>
            <SelectItem value="verified">Verified</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="flagged">Flagged</SelectItem>
          </SelectContent>
        </Select>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>Manage user accounts, verification status, and activity</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Trades</TableHead>
                <TableHead>Volume</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.username}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      user.status === 'verified' ? 'default' :
                      user.status === 'pending' ? 'secondary' : 'destructive'
                    }>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.joined}</TableCell>
                  <TableCell>{user.trades}</TableCell>
                  <TableCell>{user.volume}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                      {user.status === 'flagged' && (
                        <Button size="sm" variant="destructive">
                          <Ban className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderTrades = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search trades..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Trades</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="disputed">Disputed</SelectItem>
            <SelectItem value="escrow">In Escrow</SelectItem>
          </SelectContent>
        </Select>
        <Button>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trade Monitoring</CardTitle>
          <CardDescription>Monitor all trading activity and resolve disputes</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Trade ID</TableHead>
                <TableHead>Parties</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTrades.map((trade) => (
                <TableRow key={trade.id}>
                  <TableCell className="font-mono">{trade.id}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div><strong>Buyer:</strong> {trade.buyer}</div>
                      <div><strong>Seller:</strong> {trade.seller}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{trade.item}</div>
                      <div className="text-sm text-muted-foreground">{trade.game}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{trade.amount}</TableCell>
                  <TableCell>
                    <Badge variant={
                      trade.status === 'completed' ? 'default' :
                      trade.status === 'pending' ? 'secondary' :
                      trade.status === 'disputed' ? 'destructive' : 'outline'
                    }>
                      {trade.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{trade.timestamp}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {trade.status === 'disputed' && (
                        <>
                          <Button size="sm" variant="outline">
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage and monitor the LOOTORY trading platform</p>
        </div>
        <div className="flex space-x-2">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="trades">Trades</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          {renderOverview()}
        </TabsContent>

        <TabsContent value="users">
          {renderUsers()}
        </TabsContent>

        <TabsContent value="trades">
          {renderTrades()}
        </TabsContent>

        <TabsContent value="assets">
          <Card>
            <CardHeader>
              <CardTitle>Asset Management</CardTitle>
              <CardDescription>Monitor and moderate game assets, NFTs, and currencies</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Asset management interface coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Center</CardTitle>
              <CardDescription>Fraud detection, KYC management, and security alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Security management interface coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Analytics</CardTitle>
              <CardDescription>Detailed reporting and business intelligence</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Analytics dashboard coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
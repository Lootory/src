export interface TradingPair {
  id: string;
  symbol: string;
  baseAsset: string;
  quoteAsset: string;
  price: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

export interface OrderBookEntry {
  price: number;
  amount: number;
  total: number;
}

export interface TradeHistory {
  id: string;
  pair: string;
  type: 'buy' | 'sell';
  price: number;
  amount: number;
  total: number;
  time: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface ChartData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const mockTradingPairs: TradingPair[] = [
  {
    id: '1',
    symbol: 'LTRY/USDT',
    baseAsset: 'LTRY',
    quoteAsset: 'USDT',
    price: 2.45,
    change24h: 8.5,
    volume24h: 1234567.89,
    high24h: 2.52,
    low24h: 2.18
  },
  {
    id: '2',
    symbol: 'GOLD/USDT',
    baseAsset: 'GOLD',
    quoteAsset: 'USDT',
    price: 0.0234,
    change24h: -3.2,
    volume24h: 890234.56,
    high24h: 0.0245,
    low24h: 0.0225
  },
  {
    id: '3',
    symbol: 'GEMS/ETH',
    baseAsset: 'GEMS',
    quoteAsset: 'ETH',
    price: 0.00156,
    change24h: 12.4,
    volume24h: 456789.12,
    high24h: 0.00162,
    low24h: 0.00148
  },
  {
    id: '4',
    symbol: 'MANA/USDT',
    baseAsset: 'MANA',
    quoteAsset: 'USDT',
    price: 1.85,
    change24h: 5.7,
    volume24h: 2345678.90,
    high24h: 1.92,
    low24h: 1.76
  },
  {
    id: '5',
    symbol: 'AXS/USDT',
    baseAsset: 'AXS',
    quoteAsset: 'USDT',
    price: 12.34,
    change24h: -7.8,
    volume24h: 3456789.01,
    high24h: 13.45,
    low24h: 11.89
  }
];

export const mockBuyOrders: OrderBookEntry[] = [
  { price: 2.44, amount: 1250.5, total: 3051.22 },
  { price: 2.43, amount: 2340.8, total: 5688.14 },
  { price: 2.42, amount: 1890.2, total: 4574.28 },
  { price: 2.41, amount: 3450.9, total: 8316.67 },
  { price: 2.40, amount: 2890.4, total: 6936.96 },
  { price: 2.39, amount: 1670.3, total: 3992.02 },
  { price: 2.38, amount: 2120.7, total: 5047.27 },
  { price: 2.37, amount: 1560.8, total: 3699.10 }
];

export const mockSellOrders: OrderBookEntry[] = [
  { price: 2.45, amount: 1890.3, total: 4631.24 },
  { price: 2.46, amount: 2340.7, total: 5758.12 },
  { price: 2.47, amount: 1670.9, total: 4127.12 },
  { price: 2.48, amount: 3120.4, total: 7738.59 },
  { price: 2.49, amount: 2450.8, total: 6102.49 },
  { price: 2.50, amount: 1890.5, total: 4726.25 },
  { price: 2.51, amount: 2670.3, total: 6702.45 },
  { price: 2.52, amount: 1450.7, total: 3655.76 }
];

export const mockTradeHistory: TradeHistory[] = [
  {
    id: '1',
    pair: 'LTRY/USDT',
    type: 'buy',
    price: 2.45,
    amount: 150.5,
    total: 368.725,
    time: '14:32:15',
    status: 'completed'
  },
  {
    id: '2',
    pair: 'LTRY/USDT',
    type: 'sell',
    price: 2.44,
    amount: 89.3,
    total: 217.892,
    time: '14:31:45',
    status: 'completed'
  },
  {
    id: '3',
    pair: 'LTRY/USDT',
    type: 'buy',
    price: 2.45,
    amount: 234.7,
    total: 575.015,
    time: '14:30:22',
    status: 'completed'
  },
  {
    id: '4',
    pair: 'LTRY/USDT',
    type: 'sell',
    price: 2.43,
    amount: 167.8,
    total: 407.754,
    time: '14:29:55',
    status: 'completed'
  },
  {
    id: '5',
    pair: 'LTRY/USDT',
    type: 'buy',
    price: 2.46,
    amount: 456.2,
    total: 1122.252,
    time: '14:28:33',
    status: 'completed'
  }
];

// Chart data for different timeframes
export const mockChartData1H: ChartData[] = [
  { time: '09:00', open: 2.35, high: 2.42, low: 2.33, close: 2.40, volume: 12450 },
  { time: '10:00', open: 2.40, high: 2.48, low: 2.38, close: 2.45, volume: 15670 },
  { time: '11:00', open: 2.45, high: 2.52, low: 2.43, close: 2.48, volume: 18920 },
  { time: '12:00', open: 2.48, high: 2.51, low: 2.44, close: 2.46, volume: 14330 },
  { time: '13:00', open: 2.46, high: 2.49, low: 2.41, close: 2.43, volume: 16780 },
  { time: '14:00', open: 2.43, high: 2.47, low: 2.42, close: 2.45, volume: 13560 },
  { time: '15:00', open: 2.45, high: 2.53, low: 2.44, close: 2.50, volume: 19850 },
  { time: '16:00', open: 2.50, high: 2.55, low: 2.47, close: 2.52, volume: 21340 }
];

export const mockChartData4H: ChartData[] = [
  { time: '00:00', open: 2.18, high: 2.35, low: 2.15, close: 2.32, volume: 45670 },
  { time: '04:00', open: 2.32, high: 2.48, low: 2.28, close: 2.41, volume: 52340 },
  { time: '08:00', open: 2.41, high: 2.55, low: 2.38, close: 2.48, volume: 63890 },
  { time: '12:00', open: 2.48, high: 2.52, low: 2.42, close: 2.45, volume: 48920 },
  { time: '16:00', open: 2.45, high: 2.58, low: 2.44, close: 2.52, volume: 56780 },
  { time: '20:00', open: 2.52, high: 2.59, low: 2.47, close: 2.51, volume: 41230 }
];

export const mockChartData1D: ChartData[] = [
  { time: 'Mon', open: 2.15, high: 2.38, low: 2.12, close: 2.35, volume: 234560 },
  { time: 'Tue', open: 2.35, high: 2.52, low: 2.31, close: 2.48, volume: 287340 },
  { time: 'Wed', open: 2.48, high: 2.65, low: 2.44, close: 2.58, volume: 312890 },
  { time: 'Thu', open: 2.58, high: 2.62, low: 2.41, close: 2.45, volume: 298670 },
  { time: 'Fri', open: 2.45, high: 2.59, low: 2.43, close: 2.52, volume: 267890 },
  { time: 'Sat', open: 2.52, high: 2.56, low: 2.48, close: 2.51, volume: 189450 },
  { time: 'Sun', open: 2.51, high: 2.54, low: 2.46, close: 2.49, volume: 156780 }
];

export const mockChartData1W: ChartData[] = [
  { time: 'Week 1', open: 1.89, high: 2.15, low: 1.85, close: 2.08, volume: 1234567 },
  { time: 'Week 2', open: 2.08, high: 2.35, low: 2.02, close: 2.28, volume: 1456789 },
  { time: 'Week 3', open: 2.28, high: 2.58, low: 2.22, close: 2.45, volume: 1678901 },
  { time: 'Week 4', open: 2.45, high: 2.65, low: 2.38, close: 2.52, volume: 1589234 },
  { time: 'Week 5', open: 2.52, high: 2.68, low: 2.44, close: 2.49, volume: 1423567 },
  { time: 'Week 6', open: 2.49, high: 2.59, low: 2.41, close: 2.51, volume: 1367890 }
];

// Default chart data (1H)
export const mockChartData = mockChartData1H;

// Chart data for different trading pairs
export const pairChartData: Record<string, Record<string, ChartData[]>> = {
  'LTRY/USDT': {
    '1H': mockChartData1H,
    '4H': mockChartData4H,
    '1D': mockChartData1D,
    '1W': mockChartData1W
  },
  'GOLD/USDT': {
    '1H': [
      { time: '09:00', open: 0.0225, high: 0.0232, low: 0.0223, close: 0.0230, volume: 8450 },
      { time: '10:00', open: 0.0230, high: 0.0238, low: 0.0228, close: 0.0235, volume: 9670 },
      { time: '11:00', open: 0.0235, high: 0.0242, low: 0.0233, close: 0.0238, volume: 11920 },
      { time: '12:00', open: 0.0238, high: 0.0241, low: 0.0234, close: 0.0236, volume: 10330 },
      { time: '13:00', open: 0.0236, high: 0.0239, low: 0.0231, close: 0.0233, volume: 12780 },
      { time: '14:00', open: 0.0233, high: 0.0237, low: 0.0232, close: 0.0234, volume: 9560 },
      { time: '15:00', open: 0.0234, high: 0.0243, low: 0.0234, close: 0.0240, volume: 15850 },
      { time: '16:00', open: 0.0240, high: 0.0245, low: 0.0237, close: 0.0242, volume: 17340 }
    ],
    '4H': [
      { time: '00:00', open: 0.0218, high: 0.0235, low: 0.0215, close: 0.0232, volume: 35670 },
      { time: '04:00', open: 0.0232, high: 0.0248, low: 0.0228, close: 0.0241, volume: 42340 },
      { time: '08:00', open: 0.0241, high: 0.0255, low: 0.0238, close: 0.0248, volume: 53890 },
      { time: '12:00', open: 0.0248, high: 0.0252, low: 0.0242, close: 0.0245, volume: 38920 },
      { time: '16:00', open: 0.0245, high: 0.0258, low: 0.0244, close: 0.0252, volume: 46780 },
      { time: '20:00', open: 0.0252, high: 0.0259, low: 0.0247, close: 0.0251, volume: 31230 }
    ],
    '1D': [
      { time: 'Mon', open: 0.0215, high: 0.0238, low: 0.0212, close: 0.0235, volume: 184560 },
      { time: 'Tue', open: 0.0235, high: 0.0252, low: 0.0231, close: 0.0248, volume: 207340 },
      { time: 'Wed', open: 0.0248, high: 0.0265, low: 0.0244, close: 0.0258, volume: 232890 },
      { time: 'Thu', open: 0.0258, high: 0.0262, low: 0.0241, close: 0.0245, volume: 218670 },
      { time: 'Fri', open: 0.0245, high: 0.0259, low: 0.0243, close: 0.0252, volume: 187890 },
      { time: 'Sat', open: 0.0252, high: 0.0256, low: 0.0248, close: 0.0251, volume: 139450 },
      { time: 'Sun', open: 0.0251, high: 0.0254, low: 0.0246, close: 0.0249, volume: 116780 }
    ],
    '1W': [
      { time: 'Week 1', open: 0.0189, high: 0.0215, low: 0.0185, close: 0.0208, volume: 934567 },
      { time: 'Week 2', open: 0.0208, high: 0.0235, low: 0.0202, close: 0.0228, volume: 1156789 },
      { time: 'Week 3', open: 0.0228, high: 0.0258, low: 0.0222, close: 0.0245, volume: 1278901 },
      { time: 'Week 4', open: 0.0245, high: 0.0265, low: 0.0238, close: 0.0252, volume: 1189234 },
      { time: 'Week 5', open: 0.0252, high: 0.0268, low: 0.0244, close: 0.0249, volume: 1023567 },
      { time: 'Week 6', open: 0.0249, high: 0.0259, low: 0.0241, close: 0.0251, volume: 967890 }
    ]
  },
  'GEMS/ETH': {
    '1H': [
      { time: '09:00', open: 0.00148, high: 0.00155, low: 0.00146, close: 0.00153, volume: 5450 },
      { time: '10:00', open: 0.00153, high: 0.00161, low: 0.00151, close: 0.00158, volume: 6670 },
      { time: '11:00', open: 0.00158, high: 0.00165, low: 0.00156, close: 0.00161, volume: 8920 },
      { time: '12:00', open: 0.00161, high: 0.00164, low: 0.00157, close: 0.00159, volume: 7330 },
      { time: '13:00', open: 0.00159, high: 0.00162, low: 0.00154, close: 0.00156, volume: 9780 },
      { time: '14:00', open: 0.00156, high: 0.00160, low: 0.00155, close: 0.00157, volume: 6560 },
      { time: '15:00', open: 0.00157, high: 0.00166, low: 0.00157, close: 0.00163, volume: 12850 },
      { time: '16:00', open: 0.00163, high: 0.00168, low: 0.00160, close: 0.00165, volume: 14340 }
    ],
    '4H': [
      { time: '00:00', open: 0.00141, high: 0.00158, low: 0.00138, close: 0.00155, volume: 25670 },
      { time: '04:00', open: 0.00155, high: 0.00171, low: 0.00151, close: 0.00164, volume: 32340 },
      { time: '08:00', open: 0.00164, high: 0.00178, low: 0.00161, close: 0.00171, volume: 43890 },
      { time: '12:00', open: 0.00171, high: 0.00175, low: 0.00165, close: 0.00168, volume: 28920 },
      { time: '16:00', open: 0.00168, high: 0.00181, low: 0.00167, close: 0.00175, volume: 36780 },
      { time: '20:00', open: 0.00175, high: 0.00182, low: 0.00170, close: 0.00174, volume: 21230 }
    ],
    '1D': [
      { time: 'Mon', open: 0.00138, high: 0.00161, low: 0.00135, close: 0.00158, volume: 134560 },
      { time: 'Tue', open: 0.00158, high: 0.00175, low: 0.00154, close: 0.00168, volume: 157340 },
      { time: 'Wed', open: 0.00168, high: 0.00188, low: 0.00164, close: 0.00181, volume: 182890 },
      { time: 'Thu', open: 0.00181, high: 0.00185, low: 0.00164, close: 0.00168, volume: 168670 },
      { time: 'Fri', open: 0.00168, high: 0.00182, low: 0.00166, close: 0.00175, volume: 137890 },
      { time: 'Sat', open: 0.00175, high: 0.00179, low: 0.00171, close: 0.00174, volume: 89450 },
      { time: 'Sun', open: 0.00174, high: 0.00177, low: 0.00169, close: 0.00172, volume: 76780 }
    ],
    '1W': [
      { time: 'Week 1', open: 0.00122, high: 0.00148, low: 0.00118, close: 0.00141, volume: 634567 },
      { time: 'Week 2', open: 0.00141, high: 0.00168, low: 0.00135, close: 0.00161, volume: 756789 },
      { time: 'Week 3', open: 0.00161, high: 0.00191, low: 0.00155, close: 0.00178, volume: 878901 },
      { time: 'Week 4', open: 0.00178, high: 0.00198, low: 0.00171, close: 0.00185, volume: 789234 },
      { time: 'Week 5', open: 0.00185, high: 0.00201, low: 0.00177, close: 0.00182, volume: 623567 },
      { time: 'Week 6', open: 0.00182, high: 0.00192, low: 0.00174, close: 0.00184, volume: 567890 }
    ]
  },
  'MANA/USDT': {
    '1H': [
      { time: '09:00', open: 1.76, high: 1.83, low: 1.74, close: 1.80, volume: 18450 },
      { time: '10:00', open: 1.80, high: 1.88, low: 1.78, close: 1.85, volume: 21670 },
      { time: '11:00', open: 1.85, high: 1.92, low: 1.83, close: 1.88, volume: 25920 },
      { time: '12:00', open: 1.88, high: 1.91, low: 1.84, close: 1.86, volume: 20330 },
      { time: '13:00', open: 1.86, high: 1.89, low: 1.81, close: 1.83, volume: 23780 },
      { time: '14:00', open: 1.83, high: 1.87, low: 1.82, close: 1.84, volume: 19560 },
      { time: '15:00', open: 1.84, high: 1.93, low: 1.84, close: 1.90, volume: 28850 },
      { time: '16:00', open: 1.90, high: 1.95, low: 1.87, close: 1.92, volume: 31340 }
    ],
    '4H': [
      { time: '00:00', open: 1.68, high: 1.85, low: 1.65, close: 1.82, volume: 85670 },
      { time: '04:00', open: 1.82, high: 1.98, low: 1.78, close: 1.91, volume: 102340 },
      { time: '08:00', open: 1.91, high: 2.05, low: 1.88, close: 1.98, volume: 123890 },
      { time: '12:00', open: 1.98, high: 2.02, low: 1.92, close: 1.95, volume: 98920 },
      { time: '16:00', open: 1.95, high: 2.08, low: 1.94, close: 2.02, volume: 116780 },
      { time: '20:00', open: 2.02, high: 2.09, low: 1.97, close: 2.01, volume: 81230 }
    ],
    '1D': [
      { time: 'Mon', open: 1.65, high: 1.88, low: 1.62, close: 1.85, volume: 434560 },
      { time: 'Tue', open: 1.85, high: 2.02, low: 1.81, close: 1.98, volume: 507340 },
      { time: 'Wed', open: 1.98, high: 2.18, low: 1.94, close: 2.08, volume: 582890 },
      { time: 'Thu', open: 2.08, high: 2.12, low: 1.91, close: 1.95, volume: 518670 },
      { time: 'Fri', open: 1.95, high: 2.09, low: 1.93, close: 2.02, volume: 437890 },
      { time: 'Sat', open: 2.02, high: 2.06, low: 1.98, close: 2.01, volume: 289450 },
      { time: 'Sun', open: 2.01, high: 2.04, low: 1.96, close: 1.99, volume: 216780 }
    ],
    '1W': [
      { time: 'Week 1', open: 1.39, high: 1.75, low: 1.35, close: 1.68, volume: 1834567 },
      { time: 'Week 2', open: 1.68, high: 1.95, low: 1.62, close: 1.88, volume: 2156789 },
      { time: 'Week 3', open: 1.88, high: 2.18, low: 1.82, close: 2.05, volume: 2478901 },
      { time: 'Week 4', open: 2.05, high: 2.25, low: 1.98, close: 2.12, volume: 2189234 },
      { time: 'Week 5', open: 2.12, high: 2.28, low: 2.04, close: 2.09, volume: 1823567 },
      { time: 'Week 6', open: 2.09, high: 2.19, low: 2.01, close: 2.14, volume: 1567890 }
    ]
  },
  'AXS/USDT': {
    '1H': [
      { time: '09:00', open: 11.89, high: 12.35, low: 11.73, close: 12.20, volume: 8450 },
      { time: '10:00', open: 12.20, high: 12.88, low: 12.08, close: 12.65, volume: 9670 },
      { time: '11:00', open: 12.65, high: 13.12, low: 12.53, close: 12.88, volume: 11920 },
      { time: '12:00', open: 12.88, high: 13.01, low: 12.74, close: 12.86, volume: 10330 },
      { time: '13:00', open: 12.86, high: 12.99, low: 12.61, close: 12.73, volume: 12780 },
      { time: '14:00', open: 12.73, high: 12.87, low: 12.62, close: 12.74, volume: 9560 },
      { time: '15:00', open: 12.74, high: 13.23, low: 12.74, close: 13.10, volume: 15850 },
      { time: '16:00', open: 13.10, high: 13.35, low: 12.97, close: 13.22, volume: 17340 }
    ],
    '4H': [
      { time: '00:00', open: 11.18, high: 12.35, low: 11.05, close: 12.12, volume: 35670 },
      { time: '04:00', open: 12.12, high: 13.28, low: 11.98, close: 13.01, volume: 42340 },
      { time: '08:00', open: 13.01, high: 13.85, low: 12.88, close: 13.48, volume: 53890 },
      { time: '12:00', open: 13.48, high: 13.72, low: 13.12, close: 13.25, volume: 38920 },
      { time: '16:00', open: 13.25, high: 13.98, low: 13.14, close: 13.72, volume: 46780 },
      { time: '20:00', open: 13.72, high: 13.99, low: 13.37, close: 13.61, volume: 31230 }
    ],
    '1D': [
      { time: 'Mon', open: 10.85, high: 12.38, low: 10.52, close: 12.15, volume: 184560 },
      { time: 'Tue', open: 12.15, high: 13.22, low: 11.91, close: 12.98, volume: 207340 },
      { time: 'Wed', open: 12.98, high: 14.15, low: 12.74, close: 13.68, volume: 232890 },
      { time: 'Thu', open: 13.68, high: 13.92, low: 12.71, close: 12.95, volume: 218670 },
      { time: 'Fri', open: 12.95, high: 13.69, low: 12.83, close: 13.42, volume: 187890 },
      { time: 'Sat', open: 13.42, high: 13.66, low: 13.18, close: 13.51, volume: 139450 },
      { time: 'Sun', open: 13.51, high: 13.74, low: 13.16, close: 13.39, volume: 116780 }
    ],
    '1W': [
      { time: 'Week 1', open: 9.89, high: 11.15, low: 9.65, close: 10.88, volume: 934567 },
      { time: 'Week 2', open: 10.88, high: 12.35, low: 10.52, close: 11.98, volume: 1156789 },
      { time: 'Week 3', open: 11.98, high: 13.58, low: 11.72, close: 13.05, volume: 1278901 },
      { time: 'Week 4', open: 13.05, high: 14.25, low: 12.78, close: 13.72, volume: 1189234 },
      { time: 'Week 5', open: 13.72, high: 14.48, low: 13.34, close: 13.49, volume: 1023567 },
      { time: 'Week 6', open: 13.49, high: 13.99, low: 13.01, close: 13.71, volume: 967890 }
    ]
  }
};

// Function to get chart data by timeframe and trading pair
export const getChartDataByTimeframe = (timeframe: string, pair?: string): ChartData[] => {
  const tradingPair = pair || 'LTRY/USDT';
  
  // If we have specific data for this pair, use it
  if (pairChartData[tradingPair] && pairChartData[tradingPair][timeframe]) {
    return pairChartData[tradingPair][timeframe];
  }
  
  // Otherwise fall back to default LTRY/USDT data
  switch (timeframe) {
    case '1H':
      return mockChartData1H;
    case '4H':
      return mockChartData4H;
    case '1D':
      return mockChartData1D;
    case '1W':
      return mockChartData1W;
    default:
      return mockChartData1H;
  }
};

export const mockPortfolioBalances = [
  { asset: 'LTRY', balance: 1234.56, usdValue: 3024.67, change24h: 8.5 },
  { asset: 'USDT', balance: 5678.90, usdValue: 5678.90, change24h: 0.0 },
  { asset: 'ETH', balance: 2.345, usdValue: 4567.89, change24h: -2.3 },
  { asset: 'GOLD', balance: 89012.34, usdValue: 2083.09, change24h: -3.2 },
  { asset: 'GEMS', balance: 45678.90, usdValue: 712.59, change24h: 12.4 }
];
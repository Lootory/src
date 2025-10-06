# LOOTORY API Integration Guide

## Authentication

### Getting Started with Supabase Auth

```typescript
import { supabase } from '../utils/supabase/client'

// Sign up new user
const signUp = async (email: string, password: string, username: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username,
      }
    }
  })
  
  if (error) throw error
  return data
}

// Sign in existing user
const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  
  if (error) throw error
  return data
}

// Get current session
const getCurrentUser = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return session?.user
}
```

## Backend API Integration

### Base Configuration

```typescript
import { projectId, publicAnonKey } from './utils/supabase/info'

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-9adf12df`

// Create authenticated request headers
const createAuthHeaders = (accessToken: string) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${accessToken}`,
})

// Generic API call function
const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
    },
  })
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }
  
  return response.json()
}
```

### Trading Operations

```typescript
// Create a new trade
const createTrade = async (accessToken: string, tradeData: {
  seller_id: string
  asset_id: string
  amount: number
}) => {
  return apiCall('/trades', {
    method: 'POST',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify(tradeData),
  })
}

// Get user's trades
const getUserTrades = async (accessToken: string) => {
  return apiCall('/trades', {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Accept a trade offer
const acceptTrade = async (accessToken: string, tradeId: string) => {
  return apiCall(`/trades/${tradeId}/accept`, {
    method: 'PUT',
    headers: createAuthHeaders(accessToken),
  })
}
```

### Asset Management

```typescript
// Create new asset listing
const createAsset = async (accessToken: string, assetData: {
  name: string
  description: string
  game_id: string
  category: string
  rarity: string
  price: number
}) => {
  return apiCall('/assets', {
    method: 'POST',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify(assetData),
  })
}

// Get all available assets
const getAssets = async (filters?: {
  game?: string
  category?: string
  rarity?: string
  price_min?: number
  price_max?: number
}) => {
  const queryParams = new URLSearchParams()
  
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString())
      }
    })
  }
  
  const endpoint = `/assets${queryParams.toString() ? `?${queryParams}` : ''}`
  return apiCall(endpoint)
}
```

### Portfolio Management

```typescript
// Get user's portfolio
const getPortfolio = async (accessToken: string) => {
  return apiCall('/portfolio', {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Get portfolio performance
const getPortfolioPerformance = async (accessToken: string) => {
  return apiCall('/portfolio/performance', {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}
```

### Staking Operations

```typescript
// Get available staking pools
const getStakingPools = async (accessToken: string) => {
  return apiCall('/staking/pools', {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Stake tokens
const stakeTokens = async (accessToken: string, stakeData: {
  pool_id: string
  amount: number
}) => {
  return apiCall('/staking/stake', {
    method: 'POST',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify(stakeData),
  })
}

// Unstake tokens
const unstakeTokens = async (accessToken: string, stakeId: string) => {
  return apiCall(`/staking/unstake/${stakeId}`, {
    method: 'POST',
    headers: createAuthHeaders(accessToken),
  })
}
```

### Governance System

```typescript
// Get active proposals
const getProposals = async (accessToken: string) => {
  return apiCall('/governance/proposals', {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Cast a vote
const castVote = async (accessToken: string, voteData: {
  proposal_id: string
  vote: 'yes' | 'no' | 'abstain'
  voting_power: number
}) => {
  return apiCall('/governance/vote', {
    method: 'POST',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify(voteData),
  })
}
```

## Real-time Subscriptions

### Price Updates

```typescript
// Subscribe to real-time price updates
const subscribeToPriceUpdates = (callback: (data: any) => void) => {
  return supabase
    .channel('price-updates')
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'price_history' 
      }, 
      (payload) => {
        callback(payload)
      }
    )
    .subscribe()
}

// Subscribe to trade notifications
const subscribeToTradeNotifications = (userId: string, callback: (data: any) => void) => {
  return supabase
    .channel(`user-${userId}-trades`)
    .on('postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'trades',
        filter: `buyer_id=eq.${userId},seller_id=eq.${userId}`
      },
      (payload) => {
        callback(payload)
      }
    )
    .subscribe()
}
```

## Admin API Integration

### User Management

```typescript
// Get all users (admin only)
const getAdminUsers = async (accessToken: string, filters?: {
  status?: string
  search?: string
  limit?: number
  offset?: number
}) => {
  const queryParams = new URLSearchParams()
  
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString())
      }
    })
  }
  
  const endpoint = `/admin/users${queryParams.toString() ? `?${queryParams}` : ''}`
  return apiCall(endpoint, {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Verify user KYC (admin only)
const verifyUserKYC = async (accessToken: string, userId: string, status: 'approved' | 'rejected') => {
  return apiCall(`/admin/users/${userId}/kyc`, {
    method: 'PUT',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify({ status }),
  })
}

// Suspend user (admin only)
const suspendUser = async (accessToken: string, userId: string, reason: string) => {
  return apiCall(`/admin/users/${userId}/suspend`, {
    method: 'PUT',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify({ reason }),
  })
}
```

### Trade Management

```typescript
// Get all trades (admin only)
const getAdminTrades = async (accessToken: string, filters?: {
  status?: string
  search?: string
  limit?: number
  offset?: number
}) => {
  const queryParams = new URLSearchParams()
  
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString())
      }
    })
  }
  
  const endpoint = `/admin/trades${queryParams.toString() ? `?${queryParams}` : ''}`
  return apiCall(endpoint, {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Resolve trade dispute (admin only)
const resolveTradeDispute = async (accessToken: string, tradeId: string, resolution: {
  decision: 'favor_buyer' | 'favor_seller' | 'refund_both'
  reason: string
}) => {
  return apiCall(`/admin/trades/${tradeId}/resolve`, {
    method: 'PUT',
    headers: createAuthHeaders(accessToken),
    body: JSON.stringify(resolution),
  })
}
```

### Analytics

```typescript
// Get admin analytics
const getAdminAnalytics = async (accessToken: string, timeframe: '24h' | '7d' | '30d' | '90d' = '7d') => {
  return apiCall(`/admin/analytics?timeframe=${timeframe}`, {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}

// Get system health metrics
const getSystemHealth = async (accessToken: string) => {
  return apiCall('/admin/system/health', {
    method: 'GET',
    headers: createAuthHeaders(accessToken),
  })
}
```

## Error Handling Best Practices

```typescript
// Centralized error handling
class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string
  ) {
    super(message)
    this.name = 'APIError'
  }
}

const handleAPIError = (error: any) => {
  if (error.status === 401) {
    // Redirect to login
    window.location.href = '/login'
  } else if (error.status === 403) {
    // Show permission error
    console.error('Permission denied')
  } else if (error.status >= 500) {
    // Show system error
    console.error('System error, please try again later')
  } else {
    // Show generic error
    console.error(error.message)
  }
}

// Retry mechanism for failed requests
const retryableRequest = async (
  requestFn: () => Promise<any>,
  maxRetries: number = 3,
  delay: number = 1000
): Promise<any> => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn()
    } catch (error: any) {
      if (attempt === maxRetries || error.status < 500) {
        throw error
      }
      
      await new Promise(resolve => setTimeout(resolve, delay * attempt))
    }
  }
}
```

## Rate Limiting

```typescript
// Simple rate limiter for client-side requests
class RateLimiter {
  private requests: number[] = []
  
  constructor(
    private maxRequests: number = 100,
    private windowMs: number = 60000 // 1 minute
  ) {}
  
  canMakeRequest(): boolean {
    const now = Date.now()
    this.requests = this.requests.filter(time => now - time < this.windowMs)
    
    if (this.requests.length < this.maxRequests) {
      this.requests.push(now)
      return true
    }
    
    return false
  }
  
  getTimeUntilReset(): number {
    if (this.requests.length === 0) return 0
    
    const oldestRequest = Math.min(...this.requests)
    return Math.max(0, this.windowMs - (Date.now() - oldestRequest))
  }
}

const rateLimiter = new RateLimiter()

// Use with API calls
const rateLimitedAPICall = async (endpoint: string, options?: RequestInit) => {
  if (!rateLimiter.canMakeRequest()) {
    const waitTime = rateLimiter.getTimeUntilReset()
    throw new Error(`Rate limited. Try again in ${Math.ceil(waitTime / 1000)} seconds`)
  }
  
  return apiCall(endpoint, options)
}
```

## Testing API Integration

```typescript
// Example test for trading operations
describe('Trading API', () => {
  let accessToken: string
  
  beforeAll(async () => {
    // Get test user token
    const { data } = await signIn('test@example.com', 'password')
    accessToken = data.session.access_token
  })
  
  test('should create new trade', async () => {
    const tradeData = {
      seller_id: 'seller-uuid',
      asset_id: 'asset-uuid',
      amount: 100
    }
    
    const trade = await createTrade(accessToken, tradeData)
    
    expect(trade.id).toBeDefined()
    expect(trade.amount).toBe(100)
    expect(trade.status).toBe('pending')
  })
  
  test('should handle authentication errors', async () => {
    await expect(
      createTrade('invalid-token', {
        seller_id: 'seller-uuid',
        asset_id: 'asset-uuid',
        amount: 100
      })
    ).rejects.toThrow('Authentication required')
  })
})
```

This integration guide provides comprehensive examples for integrating with the LOOTORY backend API, covering all major features and best practices for production use.
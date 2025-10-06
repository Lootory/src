# LOOTORY Backend Architecture

## System Overview

LOOTORY is a comprehensive gaming asset trading platform built on a scalable three-tier architecture:

```
Frontend (React + Tailwind) → Backend Services (Supabase + Edge Functions) → Database (PostgreSQL)
```

## Database Entity Relationship Diagram

### Core Entities

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│      Users      │    │     Assets      │    │     Trades      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID) PK    │    │ id (UUID) PK    │    │ id (UUID) PK    │
│ email           │    │ name            │    │ buyer_id FK     │
│ username        │    │ description     │    │ seller_id FK    │
│ password_hash   │    │ game_id FK      │    │ asset_id FK     │
│ status          │    │ category        │    │ amount          │
│ kyc_status      │    │ rarity          │    │ status          │
│ created_at      │    │ owner_id FK     │    │ created_at      │
│ updated_at      │    │ price           │    │ completed_at    │
│ last_login      │    │ is_tradeable    │    │ escrow_id FK    │
└─────────────────┘    │ metadata JSON   │    │ dispute_id FK   │
                       │ created_at      │    └─────────────────┘
                       │ updated_at      │
                       └─────────────────┘

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│      Games      │    │    Wallets      │    │   Portfolios    │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID) PK    │    │ id (UUID) PK    │    │ id (UUID) PK    │
│ name            │    │ user_id FK      │    │ user_id FK      │
│ slug            │    │ type            │    │ asset_id FK     │
│ icon_url        │    │ address         │    │ quantity        │
│ is_active       │    │ balance         │    │ avg_buy_price   │
│ created_at      │    │ currency        │    │ current_value   │
│ api_config JSON │    │ is_connected    │    │ pnl             │
└─────────────────┘    │ created_at      │    │ updated_at      │
                       └─────────────────┘    └─────────────────┘

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Notifications   │    │     Orders      │    │    Escrows      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID) PK    │    │ id (UUID) PK    │    │ id (UUID) PK    │
│ user_id FK      │    │ user_id FK      │    │ trade_id FK     │
│ type            │    │ asset_id FK     │    │ amount          │
│ title           │    │ type            │    │ status          │
│ message         │    │ price           │    │ release_date    │
│ is_read         │    │ quantity        │    │ created_at      │
│ created_at      │    │ status          │    │ updated_at      │
│ metadata JSON   │    │ expires_at      │    └─────────────────┘
└─────────────────┘    │ created_at      │
                       │ filled_at       │
                       └─────────────────┘

┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Price History  │    │   Transactions  │    │    Support      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ id (UUID) PK    │    │ id (UUID) PK    │    │ id (UUID) PK    │
│ asset_id FK     │    │ user_id FK      │    │ user_id FK      │
│ price           │    │ type            │    │ subject         │
│ volume          │    │ amount          │    │ message         │
│ timestamp       │    │ currency        │    │ status          │
│ source          │    │ reference_id    │    │ priority        │
└─────────────────┘    │ status          │    │ assigned_to     │
                       │ created_at      │    │ created_at      │
                       │ processed_at    │    │ updated_at      │
                       └─────────────────┘    └─────────────────┘
```

### Entity Relationships

- **Users** (1:M) → **Assets** (owner relationship)
- **Users** (1:M) → **Trades** (buyer/seller relationship)
- **Users** (1:M) → **Wallets** (ownership)
- **Users** (1:M) → **Portfolios** (ownership)
- **Games** (1:M) → **Assets** (categorization)
- **Assets** (1:M) → **Price History** (tracking)
- **Trades** (1:1) → **Escrows** (security)
- **Users** (1:M) → **Notifications** (delivery)

## API Endpoint Structure

### Authentication Endpoints
```
POST /auth/signup
POST /auth/signin
POST /auth/signout
POST /auth/refresh
POST /auth/reset-password
POST /auth/verify-email
POST /auth/enable-2fa
POST /auth/verify-2fa
```

### User Management
```
GET    /api/users/profile
PUT    /api/users/profile
POST   /api/users/kyc/upload
GET    /api/users/kyc/status
PUT    /api/users/kyc/verify
GET    /api/users/notifications
PUT    /api/users/notifications/:id/read
DELETE /api/users/notifications/:id
```

### Asset Management
```
GET    /api/assets                    # List assets with filters
GET    /api/assets/:id               # Get specific asset
POST   /api/assets                   # Create new asset listing
PUT    /api/assets/:id               # Update asset
DELETE /api/assets/:id               # Remove asset
GET    /api/assets/:id/price-history # Price history
POST   /api/assets/import            # Bulk import from game APIs
```

### Trading System
```
GET    /api/trades                   # List trades with filters
GET    /api/trades/:id               # Get specific trade
POST   /api/trades                   # Create new trade
PUT    /api/trades/:id/accept        # Accept trade offer
PUT    /api/trades/:id/reject        # Reject trade offer
PUT    /api/trades/:id/cancel        # Cancel trade
POST   /api/trades/:id/dispute       # Create dispute
GET    /api/orders                   # List user orders
POST   /api/orders                   # Create new order
PUT    /api/orders/:id               # Update order
DELETE /api/orders/:id               # Cancel order
```

### Portfolio & Analytics
```
GET    /api/portfolio                # User portfolio
GET    /api/portfolio/performance    # Performance metrics
GET    /api/portfolio/history        # Trading history
GET    /api/analytics/dashboard      # Dashboard data
GET    /api/analytics/price-alerts   # Price alert settings
POST   /api/analytics/price-alerts   # Create price alert
```

### Wallet Integration
```
GET    /api/wallets                  # List connected wallets
POST   /api/wallets/connect          # Connect new wallet
DELETE /api/wallets/:id              # Disconnect wallet
GET    /api/wallets/:id/balance      # Get wallet balance
POST   /api/wallets/verify           # Verify wallet ownership
```

### Currency Trading
```
GET    /api/currency/rates           # Current exchange rates
GET    /api/currency/history         # Historical rates
POST   /api/currency/swap            # Currency exchange
GET    /api/currency/pairs           # Available trading pairs
```

### Staking System
```
GET    /api/staking/pools            # Available staking pools
POST   /api/staking/stake            # Stake tokens
POST   /api/staking/unstake          # Unstake tokens
GET    /api/staking/rewards          # Staking rewards
POST   /api/staking/claim            # Claim rewards
```

### Governance
```
GET    /api/governance/proposals     # Active proposals
GET    /api/governance/proposals/:id # Specific proposal
POST   /api/governance/vote          # Cast vote
GET    /api/governance/voting-power  # User voting power
```

### Admin Endpoints
```
GET    /api/admin/users              # User management
PUT    /api/admin/users/:id/verify   # Verify user
PUT    /api/admin/users/:id/suspend  # Suspend user
GET    /api/admin/trades/disputes    # Trade disputes
PUT    /api/admin/trades/:id/resolve # Resolve dispute
GET    /api/admin/analytics          # Admin analytics
GET    /api/admin/system-health      # System monitoring
```

## Real-time Architecture

### WebSocket Events
```
// User subscriptions
user.{userId}.notification     # New notifications
user.{userId}.trade_update     # Trade status changes
user.{userId}.portfolio_update # Portfolio changes

// Global subscriptions  
market.price_update            # Real-time price updates
market.volume_update           # Trading volume changes
trades.recent                  # Recent trade feed
system.maintenance             # System announcements
```

### Real-time Data Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Price Feeds   │    │  Event System   │    │    Frontend     │
│   (External)    │───▶│   (Supabase     │───▶│   (WebSocket    │
│                 │    │   Realtime)     │    │   Listeners)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Database       │    │   Redis Cache   │    │   UI Updates    │
│  (PostgreSQL)   │    │   (Session &    │    │   (Charts,      │
│                 │    │   Rate Limits)  │    │   Notifications)│
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Security Architecture

### Authentication Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Frontend     │    │   Supabase      │    │    Backend      │
│                 │    │    Auth         │    │   Services      │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│ 1. Login Form   │───▶│ 2. Verify       │    │                 │
│                 │    │    Credentials  │    │                 │
│ 4. Store Tokens │◀───│ 3. Issue JWT    │    │                 │
│                 │    │                 │    │                 │
│ 5. API Calls    │────────────────────────────▶│ 6. Verify JWT   │
│    (w/ Bearer)  │                      │    │    & Process    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Data Protection
- **Encryption**: All sensitive data encrypted at rest (AES-256)
- **HTTPS**: All API communications over TLS 1.3
- **JWT**: Stateless authentication with refresh tokens
- **Rate Limiting**: API endpoints protected against abuse
- **Input Validation**: All inputs sanitized and validated
- **SQL Injection**: Prevented through parameterized queries

## Performance Optimization

### Caching Strategy
```
┌─────────────────────────────────────────────────────────────┐
│                     Caching Layers                         │
├─────────────────────────────────────────────────────────────┤
│ Browser Cache (Static Assets) ── 1 year                    │
│ CDN Cache (Images, Icons) ──── 30 days                     │
│ Redis Cache (API Responses) ── 5-60 minutes                │
│ Database Query Cache ──────── 1-5 minutes                  │
└─────────────────────────────────────────────────────────────┘
```

### Database Optimization
- **Indexing**: Strategic indexes on frequently queried columns
- **Partitioning**: Large tables partitioned by date/user
- **Connection Pooling**: Efficient database connection management
- **Query Optimization**: Regular query performance analysis

## Deployment Architecture

### Production Environment
```
┌─────────────────────────────────────────────────────────────────┐
│                        Load Balancer                           │
│                     (Cloudflare/AWS)                           │
└─────────────────┬─────────────────┬─────────────────────────────┘
                  │                 │
      ┌───────────▼──────────┐     ┌▼──────────────────────────┐
      │     Frontend         │     │      Backend Services     │
      │   (Vercel/Netlify)   │     │    (Supabase Functions)   │
      └──────────────────────┘     └───────────┬───────────────┘
                                               │
                                   ┌───────────▼───────────────┐
                                   │       Database            │
                                   │    (Supabase/PostgreSQL)  │
                                   └───────────────────────────┘
```

### Environment Configuration
```
Development  → Local + Supabase Dev
Staging      → Vercel + Supabase Staging  
Production   → Vercel + Supabase Production
```

## Monitoring & Observability

### Key Metrics
- **Response Time**: API endpoint performance
- **Error Rate**: 4xx/5xx response tracking
- **Database Performance**: Query execution times
- **User Activity**: Active users, session duration
- **Trading Volume**: Transaction volumes and values
- **System Health**: CPU, memory, database connections

### Alerting Rules
- API response time > 2 seconds
- Error rate > 5% over 5 minutes
- Database connection pool > 80%
- Failed trades > 10 in 1 minute
- Suspected fraud activity detected

## Scalability Considerations

### Horizontal Scaling
- **Stateless Services**: All backend services designed stateless
- **Database Sharding**: Plan for user/game-based sharding
- **CDN Distribution**: Global asset distribution
- **Load Balancing**: Geographic load distribution

### Vertical Scaling
- **Resource Monitoring**: Automatic scaling triggers
- **Performance Profiling**: Regular bottleneck identification
- **Capacity Planning**: Growth-based infrastructure planning

This architecture provides a solid foundation for a production-ready gaming asset trading platform with emphasis on security, performance, and scalability.
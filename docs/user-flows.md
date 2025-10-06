# LOOTORY Backend User Flows

## Authentication & Onboarding Flow

### User Registration Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Visits   │    │   Registration  │    │   Email Sent    │
│   Sign Up Page  │───▶│   Form Submit   │───▶│   (Supabase)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ User Created    │    │ Email Click     │
                       │ (Unconfirmed)   │◀───│ Verification    │
                       └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │ Account Active  │
                       │ First Login     │
                       └─────────────────┘
```

### KYC Verification Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Profile  │    │   Upload ID     │    │   Document      │
│   KYC Required  │───▶│   Documents     │───▶│   Processing    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Trade Limits    │    │ Admin Review    │    │ Verification    │
│ Applied         │◀───│ (Manual/Auto)   │◀───│ API Check       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Trading Flow Diagrams

### Item Listing Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ User Selects    │    │ Connect Game    │    │ Asset Import    │
│ "List Item"     │───▶│ Account/Wallet  │───▶│ from API        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Ownership       │    │ Set Price &     │
                       │ Verification    │───▶│ Terms           │
                       └─────────────────┘    └─────────────────┘
                                                       │
                                                       ▼
                                              ┌─────────────────┐
                                              │ Asset Listed    │
                                              │ on Marketplace  │
                                              └─────────────────┘
```

### Trade Execution Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Buyer Places    │    │ Seller Gets     │    │ Seller Accepts/ │
│ Trade Offer     │───▶│ Notification    │───▶│ Rejects Offer   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                                               │
        ▼                                               ▼
┌─────────────────┐                            ┌─────────────────┐
│ Funds Locked    │                            │ Accept: Escrow  │
│ in Platform     │                            │ Reject: Return  │
└─────────────────┘                            └─────────────────┘
        │                                               │
        ▼                                               ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Asset Transfer  │    │ Ownership       │    │ Payment         │
│ Initiated       │───▶│ Verification    │───▶│ Released        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Dispute Resolution Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ User Reports    │    │ Trade Frozen    │    │ Admin Review    │
│ Issue           │───▶│ Automatically   │───▶│ Investigation   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Evidence        │    │ Decision Made   │
                       │ Collection      │───▶│ (Favor/Reject)  │
                       └─────────────────┘    └─────────────────┘
                                                       │
                                                       ▼
                                              ┌─────────────────┐
                                              │ Resolution      │
                                              │ Applied         │
                                              └─────────────────┘
```

## Wallet Integration Flow

### Wallet Connection Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ User Clicks     │    │ Wallet Provider │    │ User Approves   │
│ "Connect"       │───▶│ Modal Opens     │───▶│ Connection      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Signature       │    │ Wallet Address  │
                       │ Verification    │───▶│ Stored          │
                       └─────────────────┘    └─────────────────┘
                                                       │
                                                       ▼
                                              ┌─────────────────┐
                                              │ Balance Sync    │
                                              │ Started         │
                                              └─────────────────┘
```

### Asset Import Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Wallet          │    │ Blockchain      │    │ Asset           │
│ Connected       │───▶│ Query           │───▶│ Discovery       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Game API        │    │ Metadata        │    │ Portfolio       │
│ Integration     │───▶│ Enhancement     │───▶│ Updated         │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Admin Panel Workflows

### User Management Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Admin Searches  │    │ User Profile    │    │ Actions         │
│ User Database   │───▶│ Displayed       │───▶│ Available       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Trading History │    │ Verify/Suspend/ │
                       │ KYC Status      │    │ Message User    │
                       └─────────────────┘    └─────────────────┘
```

### Fraud Detection Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Automated       │    │ Alert           │    │ Admin           │
│ Detection       │───▶│ Generated       │───▶│ Investigation   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Pattern         │    │ Risk Score      │    │ Action Taken    │
│ Analysis        │    │ Calculated      │    │ (Block/Monitor) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Real-time Update Flows

### Price Update Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ External Price  │    │ Database        │    │ WebSocket       │
│ Feed            │───▶│ Update          │───▶│ Broadcast       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Rate Limiting   │    │ Historical      │    │ Frontend        │
│ & Validation    │    │ Data Storage    │    │ Charts Update   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Notification Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Event Trigger   │    │ Notification    │    │ User            │
│ (Trade, Alert)  │───▶│ Created         │───▶│ Preferences     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Delivery        │    │ Multi-Channel   │
                       │ Queue           │───▶│ Send (WS/Email) │
                       └─────────────────┘    └─────────────────┘
```

## Error Handling Flows

### API Error Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Request Fails   │    │ Error           │    │ User            │
│ (Network/Auth)  │───▶│ Classification  │───▶│ Notification    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Retry Logic     │    │ Logging &       │    │ Graceful        │
│ (If Applicable) │    │ Monitoring      │    │ Degradation     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Payment Failure Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Payment         │    │ Transaction     │    │ User & Seller   │
│ Processing      │───▶│ Rolled Back     │───▶│ Notified        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Funds Released  │    │ Trade Status    │    │ Support Ticket  │
│ from Escrow     │    │ Updated         │    │ Auto-Created    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Batch Processing Flows

### Daily Analytics Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Scheduled Job   │    │ Data            │    │ Metrics         │
│ (Cron/Queue)    │───▶│ Aggregation     │───▶│ Calculation     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ Report          │    │ Dashboard       │
                       │ Generation      │───▶│ Data Update     │
                       └─────────────────┘    └─────────────────┘
```

### Portfolio Rebalancing Flow
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Market Close    │    │ Portfolio       │    │ P&L             │
│ Trigger         │───▶│ Valuation       │───▶│ Calculation     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                ▼                       ▼
                       ┌─────────────────┐    ┌─────────────────┐
                       │ User            │    │ Notification    │
                       │ Notifications   │    │ Sent            │
                       └─────────────────┘    └─────────────────┘
```

These user flows provide a comprehensive view of how users, admins, and automated systems interact with the LOOTORY backend infrastructure, ensuring smooth operations and excellent user experience.
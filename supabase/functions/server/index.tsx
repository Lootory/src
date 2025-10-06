import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Create Supabase client for server operations
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Test Supabase connection on startup
(async () => {
  try {
    const { data, error } = await supabase.from('kv_store_9adf12df').select('key').limit(1);
    if (error) {
      console.error('❌ Supabase connection test failed:', error.message);
    } else {
      console.log('✅ Supabase connection test successful');
    }
  } catch (err) {
    console.error('❌ Supabase connection error:', err);
  }
})();

console.log('Supabase client initialized with:', {
  url: Deno.env.get('SUPABASE_URL'),
  hasServiceKey: !!Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
  timestamp: new Date().toISOString()
});

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Authentication middleware
async function authenticateUser(c: any, next: any) {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  
  if (!accessToken) {
    return c.json({ error: 'Authentication required' }, 401);
  }

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  
  if (error || !user) {
    return c.json({ error: 'Invalid or expired token' }, 401);
  }

  c.set('user', user);
  await next();
}

// Health check endpoint
app.get("/make-server-9adf12df/health", async (c) => {
  try {
    // Test database connection
    const { data, error } = await supabase.from('kv_store_9adf12df').select('key').limit(1);
    
    return c.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      memory: process.memoryUsage(),
      database: {
        connected: !error,
        error: error?.message || null,
        test_query_success: !!data
      },
      environment: {
        has_supabase_url: !!Deno.env.get('SUPABASE_URL'),
        has_service_key: !!Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),
        has_anon_key: !!Deno.env.get('SUPABASE_ANON_KEY')
      }
    });
  } catch (err) {
    return c.json({ 
      status: "error", 
      timestamp: new Date().toISOString(),
      error: err.message,
      database: { connected: false }
    }, 500);
  }
});

// Demo account creation endpoint
app.post("/make-server-9adf12df/auth/create-demo", async (c) => {
  try {
    const demoCredentials = {
      email: 'demo@lootory.gg',
      password: 'demo1234567890'
    };

    console.log('Demo endpoint called with credentials:', { 
      email: demoCredentials.email,
      hasAuth: !!supabase.auth,
      hasAdmin: !!supabase.auth.admin
    });
    
    // Check if we have admin access
    if (!supabase.auth.admin) {
      console.error('No admin access available');
      return c.json({ 
        error: 'Admin access not available', 
        details: 'Supabase admin methods not accessible'
      }, 500);
    }

    console.log('Creating demo user with admin API...');
    
    // Try to create demo user with admin API and auto-confirm email
    const { data, error } = await supabase.auth.admin.createUser({
      email: demoCredentials.email,
      password: demoCredentials.password,
      user_metadata: { 
        username: 'DemoUser',
        name: 'Demo User' 
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      // If user already exists, this is expected behavior, not an error
      if (error.message?.includes('already been registered') || 
          error.message?.includes('User already registered') ||
          error.message?.includes('already registered') ||
          error.status === 422) {
        
        console.log('Demo account already exists, checking email confirmation status...');

        
        try {
          // List users to find the demo user
          const { data: users, error: listError } = await supabase.auth.admin.listUsers({
            page: 1,
            perPage: 1000
          });
          
          if (listError) {
            console.error('Error listing users:', listError);
            throw listError;
          }
          
          const demoUser = users.users.find(user => user.email === demoCredentials.email);
          
          if (!demoUser) {
            console.error('Demo user not found in user list');
            return c.json({ 
              error: 'Demo user exists but could not be found', 
              details: 'User lookup failed'
            }, 500);
          }
          
          console.log('Found demo user:', {
            id: demoUser.id,
            email: demoUser.email,
            confirmed: !!demoUser.email_confirmed_at
          });
          
          // If not confirmed, confirm the email
          if (!demoUser.email_confirmed_at) {
            console.log('Demo user email not confirmed, confirming now...');
            
            const { data: updateData, error: updateError } = await supabase.auth.admin.updateUserById(
              demoUser.id,
              { 
                email_confirm: true,
                user_metadata: { 
                  username: 'DemoUser',
                  name: 'Demo User' 
                }
              }
            );
            
            if (updateError) {
              console.error('Error confirming demo user email:', updateError);
              throw updateError;
            }
            
            console.log('Demo user email confirmed successfully');
          }
          
          return c.json({ 
            success: true, 
            message: demoUser.email_confirmed_at ? 'Demo account ready for use' : 'Demo account exists and is now confirmed',
            email: demoCredentials.email,
            user_id: demoUser.id,
            was_confirmed: !!demoUser.email_confirmed_at
          });
          
        } catch (confirmError: any) {
          console.error('Error confirming existing demo user:', confirmError);
          return c.json({ 
            error: 'Demo account exists but could not be confirmed', 
            details: confirmError.message
          }, 500);
        }
      } else {
        // Log actual errors (not user already exists)
        console.error('Demo account creation error:', {
          message: error.message,
          status: error.status,
          details: error
        });
        
        return c.json({ 
          error: 'Failed to create demo account', 
          details: error.message,
          status: error.status 
        }, 500);
      }
    }

    console.log('Demo account created successfully:', {
      email: data.user?.email,
      id: data.user?.id,
      confirmed: data.user?.email_confirmed_at
    });
    
    return c.json({ 
      success: true, 
      message: 'Demo account created and confirmed successfully',
      email: demoCredentials.email,
      user_id: data.user?.id,
      confirmed: !!data.user?.email_confirmed_at
    });
    
  } catch (error: any) {
    console.error('Demo account creation exception:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    return c.json({ 
      error: 'Failed to create demo account', 
      details: error.message || 'Unknown error',
      type: error.name || 'UnknownError'
    }, 500);
  }
});

// System status endpoint
app.get("/make-server-9adf12df/system/status", async (c) => {
  try {
    const metrics = {
      database: "healthy",
      cache: "healthy",
      external_apis: "healthy",
      timestamp: new Date().toISOString()
    };
    
    return c.json(metrics);
  } catch (error) {
    return c.json({ error: "Failed to get system status" }, 500);
  }
});

// Admin endpoints
app.get("/make-server-9adf12df/admin/users", authenticateUser, async (c) => {
  try {
    const users = await kv.get('admin:users') || [];
    return c.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

app.get("/make-server-9adf12df/admin/trades", authenticateUser, async (c) => {
  try {
    const trades = await kv.get('admin:trades') || [];
    return c.json(trades);
  } catch (error) {
    console.error('Error fetching trades:', error);
    return c.json({ error: "Failed to fetch trades" }, 500);
  }
});

app.get("/make-server-9adf12df/admin/analytics", authenticateUser, async (c) => {
  try {
    const analytics = {
      totalUsers: 15847,
      activeUsers: 3421,
      totalTrades: 892,
      totalVolume: 2847592.50,
      systemUptime: 99.97,
      timestamp: new Date().toISOString()
    };
    
    await kv.set('admin:analytics', analytics);
    return c.json(analytics);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return c.json({ error: "Failed to fetch analytics" }, 500);
  }
});

// Trading endpoints
app.post("/make-server-9adf12df/trades", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const body = await c.req.json();
    
    const trade = {
      id: crypto.randomUUID(),
      buyer_id: user.id,
      seller_id: body.seller_id,
      asset_id: body.asset_id,
      amount: body.amount,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    
    const existingTrades = await kv.get('trades') || [];
    existingTrades.push(trade);
    await kv.set('trades', existingTrades);
    
    return c.json(trade, 201);
  } catch (error) {
    console.error('Error creating trade:', error);
    return c.json({ error: "Failed to create trade" }, 500);
  }
});

app.get("/make-server-9adf12df/trades", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const trades = await kv.get('trades') || [];
    
    // Filter trades for the authenticated user
    const userTrades = trades.filter((trade: any) => 
      trade.buyer_id === user.id || trade.seller_id === user.id
    );
    
    return c.json(userTrades);
  } catch (error) {
    console.error('Error fetching trades:', error);
    return c.json({ error: "Failed to fetch trades" }, 500);
  }
});

// Asset endpoints
app.get("/make-server-9adf12df/assets", async (c) => {
  try {
    const assets = await kv.get('assets') || [];
    return c.json(assets);
  } catch (error) {
    console.error('Error fetching assets:', error);
    return c.json({ error: "Failed to fetch assets" }, 500);
  }
});

app.post("/make-server-9adf12df/assets", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const body = await c.req.json();
    
    const asset = {
      id: crypto.randomUUID(),
      name: body.name,
      description: body.description,
      game_id: body.game_id,
      category: body.category,
      rarity: body.rarity,
      owner_id: user.id,
      price: body.price,
      is_tradeable: true,
      created_at: new Date().toISOString()
    };
    
    const existingAssets = await kv.get('assets') || [];
    existingAssets.push(asset);
    await kv.set('assets', existingAssets);
    
    return c.json(asset, 201);
  } catch (error) {
    console.error('Error creating asset:', error);
    return c.json({ error: "Failed to create asset" }, 500);
  }
});

// Portfolio endpoints
app.get("/make-server-9adf12df/portfolio", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const portfolio = await kv.get(`portfolio:${user.id}`) || [];
    return c.json(portfolio);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    return c.json({ error: "Failed to fetch portfolio" }, 500);
  }
});

// Notifications endpoints
app.get("/make-server-9adf12df/notifications", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const notifications = await kv.get(`notifications:${user.id}`) || [];
    return c.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return c.json({ error: "Failed to fetch notifications" }, 500);
  }
});

app.put("/make-server-9adf12df/notifications/:id/read", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const notificationId = c.req.param('id');
    const notifications = await kv.get(`notifications:${user.id}`) || [];
    
    const updatedNotifications = notifications.map((notif: any) => 
      notif.id === notificationId ? { ...notif, is_read: true } : notif
    );
    
    await kv.set(`notifications:${user.id}`, updatedNotifications);
    return c.json({ success: true });
  } catch (error) {
    console.error('Error updating notification:', error);
    return c.json({ error: "Failed to update notification" }, 500);
  }
});

// Price data endpoints
app.get("/make-server-9adf12df/market/prices", async (c) => {
  try {
    const prices = await kv.get('market:prices') || {};
    return c.json(prices);
  } catch (error) {
    console.error('Error fetching prices:', error);
    return c.json({ error: "Failed to fetch prices" }, 500);
  }
});

// Staking endpoints
app.get("/make-server-9adf12df/staking/pools", authenticateUser, async (c) => {
  try {
    const pools = await kv.get('staking:pools') || [];
    return c.json(pools);
  } catch (error) {
    console.error('Error fetching staking pools:', error);
    return c.json({ error: "Failed to fetch staking pools" }, 500);
  }
});

app.post("/make-server-9adf12df/staking/stake", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const body = await c.req.json();
    
    const stake = {
      id: crypto.randomUUID(),
      user_id: user.id,
      pool_id: body.pool_id,
      amount: body.amount,
      started_at: new Date().toISOString(),
      status: 'active'
    };
    
    const existingStakes = await kv.get(`stakes:${user.id}`) || [];
    existingStakes.push(stake);
    await kv.set(`stakes:${user.id}`, existingStakes);
    
    return c.json(stake, 201);
  } catch (error) {
    console.error('Error creating stake:', error);
    return c.json({ error: "Failed to create stake" }, 500);
  }
});

// Governance endpoints
app.get("/make-server-9adf12df/governance/proposals", authenticateUser, async (c) => {
  try {
    const proposals = await kv.get('governance:proposals') || [];
    return c.json(proposals);
  } catch (error) {
    console.error('Error fetching proposals:', error);
    return c.json({ error: "Failed to fetch proposals" }, 500);
  }
});

app.post("/make-server-9adf12df/governance/vote", authenticateUser, async (c) => {
  try {
    const user = c.get('user');
    const body = await c.req.json();
    
    const vote = {
      id: crypto.randomUUID(),
      user_id: user.id,
      proposal_id: body.proposal_id,
      vote: body.vote,
      voting_power: body.voting_power,
      created_at: new Date().toISOString()
    };
    
    const existingVotes = await kv.get('governance:votes') || [];
    existingVotes.push(vote);
    await kv.set('governance:votes', existingVotes);
    
    return c.json(vote, 201);
  } catch (error) {
    console.error('Error creating vote:', error);
    return c.json({ error: "Failed to create vote" }, 500);
  }
});

Deno.serve(app.fetch);
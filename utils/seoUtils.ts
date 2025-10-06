// SEO utility functions for LOOTORY platform

export interface PageSEOConfig {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

// SEO configurations for different pages
export const seoConfigs: Record<string, PageSEOConfig> = {
  dashboard: {
    title: "Dashboard - LOOTORY Gaming Trading Platform",
    description: "Access your LOOTORY dashboard to manage your gaming assets, view portfolio, track trades, and monitor LTRY token rewards.",
    keywords: "gaming dashboard, trading portfolio, LTRY rewards, gaming assets management",
    canonicalUrl: "https://lootory.gg/dashboard",
    noIndex: false
  },
  
  'items-trading': {
    title: "Items Trading - Trade Gaming Skins & Assets | LOOTORY",
    description: "Trade gaming items, skins, and digital assets from popular games. Secure P2P marketplace with escrow protection.",
    keywords: "gaming items trading, skin trading, digital assets, game items marketplace, secure trading",
    canonicalUrl: "https://lootory.gg/items-trading",
    noIndex: false
  },
  
  'currency-trading': {
    title: "Cryptocurrency Trading - Trade Digital Currencies | LOOTORY", 
    description: "Trade cryptocurrencies and game currencies on LOOTORY. Support for BTC, ETH, LTRY and major gaming tokens.",
    keywords: "cryptocurrency trading, game currency trading, BTC, ETH, LTRY token, digital currency exchange",
    canonicalUrl: "https://lootory.gg/currency-trading",
    noIndex: false
  },
  
  portfolio: {
    title: "Portfolio Management - Track Your Gaming Assets | LOOTORY",
    description: "Manage and track your gaming portfolio. View asset performance, trading history, and portfolio analytics.",
    keywords: "gaming portfolio, asset tracking, trading analytics, portfolio management, gaming investments",
    canonicalUrl: "https://lootory.gg/portfolio",
    noIndex: false
  },
  
  staking: {
    title: "LTRY Staking - Earn Rewards on Gaming Platform | LOOTORY",
    description: "Stake LTRY tokens and earn rewards up to 15.8% APY. Multiple staking pools with flexible terms and gaming benefits.",
    keywords: "LTRY staking, cryptocurrency staking, gaming token rewards, DeFi staking, passive income",
    canonicalUrl: "https://lootory.gg/staking",
    noIndex: false
  },
  
  voting: {
    title: "Governance Voting - Shape LOOTORY's Future | LOOTORY",
    description: "Participate in LOOTORY governance. Vote on new game listings, platform features, and community proposals.",
    keywords: "DAO governance, community voting, gaming platform governance, decentralized voting, LTRY governance",
    canonicalUrl: "https://lootory.gg/voting",
    noIndex: false
  },
  
  wallet: {
    title: "Wallet Management - Secure Gaming Asset Storage | LOOTORY",
    description: "Manage your digital wallet on LOOTORY. Secure storage for gaming assets, cryptocurrencies, and LTRY tokens.",
    keywords: "gaming wallet, cryptocurrency wallet, secure storage, digital asset management, LTRY wallet",
    canonicalUrl: "https://lootory.gg/wallet",
    noIndex: false
  },
  
  profile: {
    title: "User Profile - Manage Your Gaming Identity | LOOTORY",
    description: "Customize your LOOTORY profile, manage settings, view trading history, and connect with the gaming community.",
    keywords: "user profile, gaming profile, trading history, account settings, gaming community",
    canonicalUrl: "https://lootory.gg/profile",
    noIndex: false
  }
};

// Generate sitemap data
export const generateSitemap = () => {
  const baseUrl = "https://lootory.gg";
  const currentDate = new Date().toISOString().split('T')[0];
  
  const pages = [
    { url: baseUrl, priority: '1.0', changefreq: 'daily' },
    { url: `${baseUrl}/dashboard`, priority: '0.9', changefreq: 'daily' },
    { url: `${baseUrl}/items-trading`, priority: '0.9', changefreq: 'hourly' },
    { url: `${baseUrl}/currency-trading`, priority: '0.9', changefreq: 'hourly' },
    { url: `${baseUrl}/portfolio`, priority: '0.8', changefreq: 'daily' },
    { url: `${baseUrl}/staking`, priority: '0.8', changefreq: 'daily' },
    { url: `${baseUrl}/voting`, priority: '0.7', changefreq: 'weekly' },
    { url: `${baseUrl}/wallet`, priority: '0.8', changefreq: 'daily' },
    { url: `${baseUrl}/profile`, priority: '0.6', changefreq: 'weekly' }
  ];

  return pages.map(page => ({
    ...page,
    lastmod: currentDate
  }));
};

// Generate robots.txt content
export const generateRobotsTxt = () => {
  return `User-agent: *
Allow: /
Allow: /dashboard
Allow: /items-trading
Allow: /currency-trading
Allow: /portfolio
Allow: /staking
Allow: /voting
Allow: /wallet
Allow: /profile

# Disallow private or sensitive areas
Disallow: /api/
Disallow: /admin/
Disallow: /_next/
Disallow: /supabase/

# Sitemap
Sitemap: https://lootory.gg/sitemap.xml

# Crawl-delay for respectful crawling
Crawl-delay: 1`;
};

// Meta tag validation
export const validateMetaTags = () => {
  const requiredTags = [
    'description',
    'robots',
    'og:title',
    'og:description',
    'og:image',
    'twitter:card'
  ];
  
  const missingTags: string[] = [];
  
  requiredTags.forEach(tag => {
    const selector = tag.startsWith('og:') ? `meta[property="${tag}"]` : `meta[name="${tag}"]`;
    const element = document.querySelector(selector);
    
    if (!element) {
      missingTags.push(tag);
    }
  });
  
  return {
    isValid: missingTags.length === 0,
    missingTags
  };
};

// Check for noindex issues
export const checkNoIndexIssues = () => {
  const robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
  const googlebotMeta = document.querySelector('meta[name="googlebot"]') as HTMLMetaElement;
  const noIndexHeader = document.querySelector('meta[http-equiv="X-Robots-Tag"]') as HTMLMetaElement;
  
  const issues: string[] = [];
  const details: { tag: string; content: string }[] = [];
  
  if (robotsMeta) {
    details.push({ tag: 'robots', content: robotsMeta.content });
    if (robotsMeta.content.includes('noindex')) {
      issues.push('Meta robots tag contains noindex directive');
    }
  } else {
    issues.push('Missing robots meta tag');
  }
  
  if (googlebotMeta) {
    details.push({ tag: 'googlebot', content: googlebotMeta.content });
    if (googlebotMeta.content.includes('noindex')) {
      issues.push('Meta googlebot tag contains noindex directive');
    }
  }
  
  if (noIndexHeader && noIndexHeader.content.includes('noindex')) {
    issues.push('HTTP header contains noindex directive');
    details.push({ tag: 'X-Robots-Tag', content: noIndexHeader.content });
  }
  
  // Check if page is public (not requiring authentication)
  const isPublicPage = !document.querySelector('[data-authenticated="true"]');
  if (isPublicPage) {
    details.push({ tag: 'page-type', content: 'public (no auth required)' });
  } else {
    details.push({ tag: 'page-type', content: 'authenticated' });
  }
  
  return {
    hasIssues: issues.length > 0,
    issues,
    details
  };
};
import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

export function SEOHead({
  title = "LOOTORY - Gaming Assets Trading Platform | P2P Trading for Web3 & Web2 Games",
  description = "Trade gaming assets, skins, NFTs, and game currencies on LOOTORY. Peer-to-peer trading platform for web3 and web2 games with LTRY token rewards, staking, and governance.",
  keywords = "gaming assets trading, NFT trading, game skins, cryptocurrency trading, P2P trading, web3 gaming, game currencies, LTRY token, staking, gaming marketplace",
  ogTitle,
  ogDescription,
  ogImage = "https://lootory.gg/og-image.jpg",
  canonicalUrl = "https://lootory.gg",
  noIndex = false
}: SEOHeadProps) {
  
  useEffect(() => {
    // Set document title
    document.title = title;
    
    // Helper function to set or update meta tags
    const setMetaTag = (name: string, content: string, property?: boolean) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    };

    // Set or update link tags
    const setLinkTag = (rel: string, href: string) => {
      let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
      
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        document.head.appendChild(link);
      }
      
      link.setAttribute('href', href);
    };

    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    setMetaTag('author', 'LOOTORY Team');
    setMetaTag('viewport', 'width=device-width, initial-scale=1.0');
    
    // Robots meta tag - be very explicit about indexing
    if (noIndex) {
      setMetaTag('robots', 'noindex, nofollow');
    } else {
      // Explicitly allow indexing with comprehensive directives
      setMetaTag('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1, all');
    }
    
    // Also set googlebot specific directive for extra clarity
    if (!noIndex) {
      setMetaTag('googlebot', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    }
    
    // Open Graph meta tags
    setMetaTag('og:title', ogTitle || title, true);
    setMetaTag('og:description', ogDescription || description, true);
    setMetaTag('og:image', ogImage, true);
    setMetaTag('og:url', canonicalUrl, true);
    setMetaTag('og:type', 'website', true);
    setMetaTag('og:site_name', 'LOOTORY', true);
    setMetaTag('og:locale', 'en_US', true);
    
    // Twitter Card meta tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', ogTitle || title);
    setMetaTag('twitter:description', ogDescription || description);
    setMetaTag('twitter:image', ogImage);
    setMetaTag('twitter:site', '@lootory_gg');
    setMetaTag('twitter:creator', '@lootory_gg');
    
    // Additional SEO meta tags
    setMetaTag('theme-color', '#7c3aed');
    setMetaTag('msapplication-TileColor', '#7c3aed');
    setMetaTag('application-name', 'LOOTORY');
    setMetaTag('apple-mobile-web-app-title', 'LOOTORY');
    setMetaTag('apple-mobile-web-app-capable', 'yes');
    setMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');
    
    // Canonical URL
    setLinkTag('canonical', canonicalUrl);
    
    // Preconnect to external domains for performance
    setLinkTag('preconnect', 'https://fonts.googleapis.com');
    setLinkTag('preconnect', 'https://fonts.gstatic.com');
    
    // Language and alternate links
    const setAlternateLink = (hreflang: string, href: string) => {
      let link = document.querySelector(`link[hreflang="${hreflang}"]`) as HTMLLinkElement;
      
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', hreflang);
        document.head.appendChild(link);
      }
      
      link.setAttribute('href', href);
    };
    
    setAlternateLink('en', canonicalUrl);
    setAlternateLink('x-default', canonicalUrl);
    
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl, noIndex]);

  // Add structured data for better SEO
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "LOOTORY",
      "description": description,
      "url": canonicalUrl,
      "applicationCategory": "GameApplication",
      "operatingSystem": "Web Browser",
      "offers": {
        "@type": "Offer",
        "category": "Gaming",
        "description": "P2P trading platform for gaming assets"
      },
      "provider": {
        "@type": "Organization",
        "name": "LOOTORY",
        "url": canonicalUrl,
        "logo": {
          "@type": "ImageObject",
          "url": ogImage
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "email": "info@lootory.gg",
          "contactType": "customer service"
        }
      },
      "potentialAction": {
        "@type": "UseAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": canonicalUrl,
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        }
      }
    };

    // Remove existing structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
    
    return () => {
      // Cleanup on unmount
      const scriptToRemove = document.querySelector('script[type="application/ld+json"]');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [description, canonicalUrl, ogImage]);

  return null; // This component doesn't render anything
}
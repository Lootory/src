import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { type GitHubUser, type GitHubAuthResult } from './github/client';

interface GitHubContextType {
  user: GitHubUser | null;
  accessToken: string | null;
  isVerifiedDeveloper: boolean;
  isConnected: boolean;
  connectGitHub: (result: GitHubAuthResult) => void;
  disconnectGitHub: () => void;
  refreshUserData: () => Promise<void>;
}

const GitHubContext = createContext<GitHubContextType | undefined>(undefined);

export function GitHubProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isVerifiedDeveloper, setIsVerifiedDeveloper] = useState(false);

  const isConnected = !!user;

  // Load GitHub data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('github_user');
    const savedToken = localStorage.getItem('github_access_token');
    
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setAccessToken(savedToken);
      } catch (error) {
        console.error('Error loading GitHub data from localStorage:', error);
        // Clear invalid data
        localStorage.removeItem('github_user');
        localStorage.removeItem('github_access_token');
      }
    }
  }, []);

  // Update verified developer status when user changes
  useEffect(() => {
    const checkDeveloperStatus = async () => {
      if (user) {
        // Import the client dynamically to avoid circular dependencies
        const { githubClient } = await import('./github/client');
        const verified = await githubClient.isVerifiedGameDeveloper(user.login, accessToken || undefined);
        setIsVerifiedDeveloper(verified);
      } else {
        setIsVerifiedDeveloper(false);
      }
    };

    checkDeveloperStatus();
  }, [user, accessToken]);

  const connectGitHub = (result: GitHubAuthResult) => {
    if (result.success && result.user) {
      setUser(result.user);
      setAccessToken(result.access_token || null);
      
      // Save to localStorage
      localStorage.setItem('github_user', JSON.stringify(result.user));
      if (result.access_token) {
        localStorage.setItem('github_access_token', result.access_token);
      }
    }
  };

  const disconnectGitHub = () => {
    setUser(null);
    setAccessToken(null);
    setIsVerifiedDeveloper(false);
    
    // Clear localStorage
    localStorage.removeItem('github_user');
    localStorage.removeItem('github_access_token');
  };

  const refreshUserData = async () => {
    if (user && accessToken) {
      try {
        // In a real implementation, this would fetch fresh user data from GitHub API
        // For now, we'll just refresh the verified status
        const { githubClient } = await import('./github/client');
        const verified = await githubClient.isVerifiedGameDeveloper(user.login, accessToken);
        setIsVerifiedDeveloper(verified);
      } catch (error) {
        console.error('Error refreshing GitHub data:', error);
      }
    }
  };

  const value: GitHubContextType = {
    user,
    accessToken,
    isVerifiedDeveloper,
    isConnected,
    connectGitHub,
    disconnectGitHub,
    refreshUserData
  };

  return (
    <GitHubContext.Provider value={value}>
      {children}
    </GitHubContext.Provider>
  );
}

export function useGitHub() {
  const context = useContext(GitHubContext);
  if (context === undefined) {
    throw new Error('useGitHub must be used within a GitHubProvider');
  }
  return context;
}

// Custom hook for getting developer benefits
export function useDeveloperBenefits() {
  const { isVerifiedDeveloper, user } = useGitHub();
  
  return {
    hasReducedFees: isVerifiedDeveloper,
    feeDiscountPercent: isVerifiedDeveloper ? 25 : 0, // 25% discount for verified developers
    canAccessBetaFeatures: isVerifiedDeveloper,
    hasVerifiedBadge: isVerifiedDeveloper,
    prioritySupport: isVerifiedDeveloper,
    developerTier: isVerifiedDeveloper ? 'verified' : user ? 'connected' : 'none'
  };
}
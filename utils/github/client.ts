// GitHub API client for LOOTORY platform integration

export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
  html_url: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  clone_url: string;
  homepage: string | null;
  archived: boolean;
  fork: boolean;
  private: boolean;
}

export interface GitHubAuthResult {
  success: boolean;
  user?: GitHubUser;
  access_token?: string;
  error?: string;
}

class GitHubClient {
  private baseURL = 'https://api.github.com';
  private clientId = 'YOUR_GITHUB_CLIENT_ID'; // Replace with actual client ID
  
  // Mock authentication for demo purposes
  async authenticateWithGitHub(): Promise<GitHubAuthResult> {
    // In a real implementation, this would handle OAuth flow
    // For demo, return mock successful authentication
    return {
      success: true,
      user: {
        id: 123456,
        login: 'lootory_dev',
        avatar_url: 'https://avatars.githubusercontent.com/u/123456?v=4',
        name: 'LOOTORY Developer',
        company: '@lootory-platform',
        blog: 'https://lootory.gg',
        location: 'Global',
        email: 'dev@lootory.gg',
        bio: 'Building the future of gaming asset trading 🎮⚡',
        public_repos: 15,
        followers: 324,
        following: 89,
        created_at: '2020-01-15T10:30:00Z',
        updated_at: '2024-12-15T14:20:00Z',
        html_url: 'https://github.com/lootory_dev'
      },
      access_token: 'mock_access_token_123'
    };
  }

  // Get user repositories with gaming-related filtering
  async getUserRepositories(username: string, accessToken?: string): Promise<GitHubRepository[]> {
    // Mock repositories for demo
    return [
      {
        id: 1,
        name: 'unity-game-assets',
        full_name: 'lootory_dev/unity-game-assets',
        description: 'Collection of reusable Unity game assets and scripts',
        html_url: 'https://github.com/lootory_dev/unity-game-assets',
        language: 'C#',
        stargazers_count: 245,
        forks_count: 38,
        topics: ['unity', 'gamedev', 'assets', 'gaming'],
        created_at: '2023-06-15T10:30:00Z',
        updated_at: '2024-12-10T16:45:00Z',
        pushed_at: '2024-12-10T16:45:00Z',
        clone_url: 'https://github.com/lootory_dev/unity-game-assets.git',
        homepage: 'https://unity-assets.lootory.gg',
        archived: false,
        fork: false,
        private: false
      },
      {
        id: 2,
        name: 'blockchain-gaming-sdk',
        full_name: 'lootory_dev/blockchain-gaming-sdk',
        description: 'SDK for integrating blockchain features into games',
        html_url: 'https://github.com/lootory_dev/blockchain-gaming-sdk',
        language: 'TypeScript',
        stargazers_count: 189,
        forks_count: 23,
        topics: ['blockchain', 'web3', 'gaming', 'nft', 'ethereum'],
        created_at: '2023-09-20T14:20:00Z',
        updated_at: '2024-12-08T11:30:00Z',
        pushed_at: '2024-12-08T11:30:00Z',
        clone_url: 'https://github.com/lootory_dev/blockchain-gaming-sdk.git',
        homepage: null,
        archived: false,
        fork: false,
        private: false
      },
      {
        id: 3,
        name: 'pixel-art-generator',
        full_name: 'lootory_dev/pixel-art-generator',
        description: 'AI-powered pixel art generator for indie games',
        html_url: 'https://github.com/lootory_dev/pixel-art-generator',
        language: 'Python',
        stargazers_count: 78,
        forks_count: 12,
        topics: ['pixel-art', 'ai', 'procedural-generation', 'gamedev'],
        created_at: '2024-03-10T09:15:00Z',
        updated_at: '2024-11-28T13:22:00Z',
        pushed_at: '2024-11-28T13:22:00Z',
        clone_url: 'https://github.com/lootory_dev/pixel-art-generator.git',
        homepage: 'https://pixelgen.lootory.gg',
        archived: false,
        fork: false,
        private: false
      }
    ];
  }

  // Get gaming-related repositories
  async getGamingRepositories(username: string, accessToken?: string): Promise<GitHubRepository[]> {
    const repos = await this.getUserRepositories(username, accessToken);
    
    // Filter for gaming-related repositories
    const gamingKeywords = [
      'game', 'gaming', 'unity', 'unreal', 'godot', 'gamedev', 
      'nft', 'blockchain', 'web3', 'pixel', 'sprite', 'asset',
      'engine', 'shader', 'ai', 'procedural', 'minecraft', 'roblox'
    ];
    
    return repos.filter(repo => {
      const searchText = `${repo.name} ${repo.description || ''} ${repo.topics.join(' ')}`.toLowerCase();
      return gamingKeywords.some(keyword => searchText.includes(keyword));
    });
  }

  // Check if user is verified game developer
  async isVerifiedGameDeveloper(username: string, accessToken?: string): Promise<boolean> {
    const repos = await this.getGamingRepositories(username, accessToken);
    
    // Criteria for verified developer:
    // - At least 3 gaming repositories
    // - Total stars > 100
    // - At least one repo with 50+ stars
    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const hasPopularRepo = repos.some(repo => repo.stargazers_count >= 50);
    
    return repos.length >= 3 && totalStars > 100 && hasPopularRepo;
  }

  // Get contribution stats
  async getContributionStats(username: string): Promise<{
    totalCommits: number;
    currentStreak: number;
    longestStreak: number;
    contributionsLastYear: number;
  }> {
    // Mock data for demo
    return {
      totalCommits: 1247,
      currentStreak: 23,
      longestStreak: 78,
      contributionsLastYear: 489
    };
  }

  // Initialize OAuth flow (opens popup)
  initiateOAuthFlow(): Promise<GitHubAuthResult> {
    return new Promise((resolve) => {
      // Mock OAuth flow - in real implementation, this would open GitHub OAuth
      setTimeout(() => {
        resolve(this.authenticateWithGitHub());
      }, 1500);
    });
  }
}

export const githubClient = new GitHubClient();

// Helper functions
export const isGamingRepository = (repo: GitHubRepository): boolean => {
  const gamingKeywords = [
    'game', 'gaming', 'unity', 'unreal', 'godot', 'gamedev', 
    'nft', 'blockchain', 'web3', 'pixel', 'sprite', 'asset'
  ];
  
  const searchText = `${repo.name} ${repo.description || ''} ${repo.topics.join(' ')}`.toLowerCase();
  return gamingKeywords.some(keyword => searchText.includes(keyword));
};

export const getLanguageColor = (language: string | null): string => {
  const colors: Record<string, string> = {
    'TypeScript': '#3178c6',
    'JavaScript': '#f7df1e',
    'Python': '#3776ab',
    'C#': '#239120',
    'C++': '#00599c',
    'Java': '#ed8b00',
    'Rust': '#dea584',
    'Go': '#00add8',
    'Swift': '#fa7343',
    'Kotlin': '#a97bff',
    'HTML': '#e34c26',
    'CSS': '#1572b6',
    'SCSS': '#cf649a'
  };
  
  return colors[language || ''] || '#6b7280';
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Github, 
  Star, 
  GitFork, 
  Calendar, 
  MapPin, 
  Link as LinkIcon,
  Building,
  Mail,
  Users,
  Code,
  Verified,
  TrendingUp,
  BookOpen,
  ExternalLink
} from 'lucide-react';
import { 
  githubClient, 
  type GitHubUser, 
  type GitHubRepository,
  getLanguageColor,
  formatDate 
} from '../utils/github/client';

interface GitHubProfileProps {
  user: GitHubUser;
  accessToken?: string;
  showFullProfile?: boolean;
  onDisconnect?: () => void;
}

export function GitHubProfile({ user, accessToken, showFullProfile = true, onDisconnect }: GitHubProfileProps) {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [gamingRepos, setGamingRepos] = useState<GitHubRepository[]>([]);
  const [isVerifiedDev, setIsVerifiedDev] = useState(false);
  const [contributionStats, setContributionStats] = useState<{
    totalCommits: number;
    currentStreak: number;
    longestStreak: number;
    contributionsLastYear: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadGitHubData = async () => {
      try {
        setIsLoading(true);
        
        // Load repositories
        const [allRepos, gaming, verified, stats] = await Promise.all([
          githubClient.getUserRepositories(user.login, accessToken),
          githubClient.getGamingRepositories(user.login, accessToken),
          githubClient.isVerifiedGameDeveloper(user.login, accessToken),
          githubClient.getContributionStats(user.login)
        ]);

        setRepositories(allRepos);
        setGamingRepos(gaming);
        setIsVerifiedDev(verified);
        setContributionStats(stats);
      } catch (error) {
        console.error('Error loading GitHub data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadGitHubData();
  }, [user.login, accessToken]);

  const totalStars = repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repositories.reduce((sum, repo) => sum + repo.forks_count, 0);

  // Get top languages
  const languageStats = repositories.reduce((acc, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {} as Record<string, number>);

  const topLanguages = Object.entries(languageStats)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  if (!showFullProfile) {
    // Compact version for profile cards
    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user.avatar_url} alt={user.login} />
              <AvatarFallback>{user.login[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <p className="font-medium truncate">{user.name || user.login}</p>
                {isVerifiedDev && (
                  <Badge variant="secondary" className="text-xs">
                    <Verified className="w-3 h-3 mr-1" />
                    Verified Dev
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground truncate">@{user.login}</p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                <span className="flex items-center">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {repositories.length} repos
                </span>
                <span className="flex items-center">
                  <Star className="w-3 h-3 mr-1" />
                  {totalStars}
                </span>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(user.html_url, '_blank')}
            >
              <Github className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col items-center md:items-start">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={user.avatar_url} alt={user.login} />
                <AvatarFallback className="text-xl">{user.login[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(user.html_url, '_blank')}
                className="mb-2"
              >
                <Github className="w-4 h-4 mr-2" />
                View on GitHub
              </Button>
              
              {onDisconnect && (
                <Button variant="ghost" size="sm" onClick={onDisconnect}>
                  Disconnect
                </Button>
              )}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h2 className="text-2xl font-bold">{user.name || user.login}</h2>
                    {isVerifiedDev && (
                      <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                        <Verified className="w-3 h-3 mr-1" />
                        Verified Game Developer
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground text-lg">@{user.login}</p>
                </div>
              </div>
              
              {user.bio && (
                <p className="text-muted-foreground mb-4">{user.bio}</p>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {user.company && (
                  <div className="flex items-center space-x-2">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <span>{user.company}</span>
                  </div>
                )}
                
                {user.location && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{user.location}</span>
                  </div>
                )}
                
                {user.blog && (
                  <div className="flex items-center space-x-2">
                    <LinkIcon className="w-4 h-4 text-muted-foreground" />
                    <a 
                      href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {user.blog}
                    </a>
                  </div>
                )}
                
                {user.email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span>{user.email}</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Joined {formatDate(user.created_at)}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <Separator className="my-6" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{user.public_repos}</div>
              <div className="text-sm text-muted-foreground">Repositories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{totalStars}</div>
              <div className="text-sm text-muted-foreground">Stars</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{totalForks}</div>
              <div className="text-sm text-muted-foreground">Forks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{user.followers}</div>
              <div className="text-sm text-muted-foreground">Followers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-600">{gamingRepos.length}</div>
              <div className="text-sm text-muted-foreground">Gaming Repos</div>
            </div>
            {contributionStats && (
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{contributionStats.contributionsLastYear}</div>
                <div className="text-sm text-muted-foreground">Contributions</div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tabs for detailed information */}
      <Tabs defaultValue="gaming" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="gaming">Gaming Projects</TabsTrigger>
          <TabsTrigger value="repositories">All Repositories</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
        </TabsList>
        
        <TabsContent value="gaming" className="space-y-4">
          <div className="grid gap-4">
            {gamingRepos.length > 0 ? gamingRepos.map((repo) => (
              <Card key={repo.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-lg hover:text-blue-600">
                          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                            {repo.name}
                          </a>
                        </h3>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </div>
                      
                      {repo.description && (
                        <p className="text-muted-foreground mb-3">{repo.description}</p>
                      )}
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {repo.topics.map((topic) => (
                          <Badge key={topic} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        {repo.language && (
                          <div className="flex items-center space-x-1">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: getLanguageColor(repo.language) }}
                            />
                            <span>{repo.language}</span>
                          </div>
                        )}
                        
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4" />
                          <span>{repo.stargazers_count}</span>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <GitFork className="w-4 h-4" />
                          <span>{repo.forks_count}</span>
                        </div>
                        
                        <span>Updated {formatDate(repo.updated_at)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Code className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No Gaming Projects Found</h3>
                  <p className="text-muted-foreground">
                    Start building gaming projects to showcase your development skills!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="repositories" className="space-y-4">
          <div className="grid gap-4">
            {repositories.slice(0, 10).map((repo) => (
              <Card key={repo.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold hover:text-blue-600">
                          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                            {repo.name}
                          </a>
                        </h3>
                        {repo.fork && <Badge variant="outline" className="text-xs">Fork</Badge>}
                        {repo.archived && <Badge variant="secondary" className="text-xs">Archived</Badge>}
                      </div>
                      
                      {repo.description && (
                        <p className="text-muted-foreground text-sm mb-2">{repo.description}</p>
                      )}
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        {repo.language && (
                          <div className="flex items-center space-x-1">
                            <div 
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: getLanguageColor(repo.language) }}
                            />
                            <span>{repo.language}</span>
                          </div>
                        )}
                        
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4" />
                          <span>{repo.stargazers_count}</span>
                        </div>
                        
                        <div className="flex items-center space-x-1">
                          <GitFork className="w-4 h-4" />
                          <span>{repo.forks_count}</span>
                        </div>
                        
                        <span>Updated {formatDate(repo.updated_at)}</span>
                      </div>
                    </div>
                    
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="stats" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Languages */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Code className="w-5 h-5" />
                  <span>Top Languages</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topLanguages.map(([language, count]) => (
                    <div key={language} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: getLanguageColor(language) }}
                        />
                        <span className="text-sm font-medium">{language}</span>
                      </div>
                      <Badge variant="secondary">{count} repos</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Contribution Stats */}
            {contributionStats && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Contribution Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Total Commits</span>
                      <span className="font-semibold">{contributionStats.totalCommits.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Current Streak</span>
                      <span className="font-semibold">{contributionStats.currentStreak} days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Longest Streak</span>
                      <span className="font-semibold">{contributionStats.longestStreak} days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">This Year</span>
                      <span className="font-semibold">{contributionStats.contributionsLastYear} contributions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
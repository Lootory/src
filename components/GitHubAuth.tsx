import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Loader2, Github, CheckCircle, AlertCircle } from 'lucide-react';
import { githubClient, type GitHubAuthResult } from '../utils/github/client';
import { toast } from 'sonner@2.0.3';

interface GitHubAuthProps {
  onAuthSuccess: (result: GitHubAuthResult) => void;
  onClose?: () => void;
  isModal?: boolean;
}

export function GitHubAuth({ onAuthSuccess, onClose, isModal = false }: GitHubAuthProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [authStep, setAuthStep] = useState<'initial' | 'authorizing' | 'success' | 'error'>('initial');

  const handleGitHubAuth = async () => {
    setIsLoading(true);
    setAuthStep('authorizing');

    try {
      const result = await githubClient.initiateOAuthFlow();
      
      if (result.success && result.user) {
        setAuthStep('success');
        toast.success('GitHub account connected successfully!', {
          description: `Welcome, ${result.user.name || result.user.login}!`
        });
        onAuthSuccess(result);
        
        // Auto-close after success
        setTimeout(() => {
          onClose?.();
        }, 2000);
      } else {
        setAuthStep('error');
        toast.error('GitHub authentication failed', {
          description: result.error || 'Please try again'
        });
      }
    } catch (error) {
      setAuthStep('error');
      console.error('GitHub auth error:', error);
      toast.error('Authentication error', {
        description: 'Failed to connect to GitHub. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (authStep) {
      case 'authorizing':
        return (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-900 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Connecting to GitHub</h3>
            <p className="text-muted-foreground">Please wait while we authenticate your account...</p>
          </div>
        );

      case 'success':
        return (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-green-600 mb-2">Successfully Connected!</h3>
            <p className="text-muted-foreground">Your GitHub account has been linked to LOOTORY.</p>
          </div>
        );

      case 'error':
        return (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-red-600 mb-2">Connection Failed</h3>
            <p className="text-muted-foreground mb-4">We couldn't connect to your GitHub account.</p>
            <Button 
              onClick={() => setAuthStep('initial')} 
              variant="outline"
              className="mr-2"
            >
              Try Again
            </Button>
            {onClose && (
              <Button onClick={onClose} variant="ghost">
                Cancel
              </Button>
            )}
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Github className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Connect GitHub Account</h3>
              <p className="text-muted-foreground">
                Link your GitHub profile to showcase your gaming projects and get developer benefits.
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                  <h4 className="font-medium text-sm mb-1">Developer Status</h4>
                  <p className="text-xs text-muted-foreground">Get verified developer badge</p>
                </div>
                
                <div className="text-center p-4 border rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                  <h4 className="font-medium text-sm mb-1">Showcase Projects</h4>
                  <p className="text-xs text-muted-foreground">Display your gaming repos</p>
                </div>
                
                <div className="text-center p-4 border rounded-lg">
                  <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <h4 className="font-medium text-sm mb-1">Trading Benefits</h4>
                  <p className="text-xs text-muted-foreground">Reduced fees for developers</p>
                </div>
              </div>

              <div className="space-y-2">
                <Button 
                  onClick={handleGitHubAuth}
                  disabled={isLoading}
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Github className="w-4 h-4 mr-2" />
                      Connect with GitHub
                    </>
                  )}
                </Button>
                
                {onClose && (
                  <Button onClick={onClose} variant="ghost" className="w-full">
                    Cancel
                  </Button>
                )}
              </div>

              <div className="text-xs text-muted-foreground text-center space-y-1">
                <p>By connecting, you agree to share your public GitHub profile information.</p>
                <p>We only access public repositories and profile data.</p>
              </div>
            </div>
          </div>
        );
    }
  };

  if (isModal) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="pb-4">
          <CardTitle className="text-center">GitHub Integration</CardTitle>
          <CardDescription className="text-center">
            Connect your developer profile to LOOTORY
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderContent()}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {renderContent()}
    </div>
  );
}
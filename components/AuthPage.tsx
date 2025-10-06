import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Shield, 
  Gamepad2,
  Chrome
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { supabase } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner@2.0.3';

interface AuthPageProps {
  onAuthenticated: () => void;
}

export function AuthPage({ onAuthenticated }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    username: '',
    agreeToTerms: false
  });

  // Demo account credentials
  const demoCredentials = {
    email: 'demo@lootory.gg',
    password: 'demo1234567890'
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        // Sign in
        const { data, error } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (error) throw error;

        toast.success('Welcome back!', {
          description: 'You have successfully signed in to LOOTORY.',
        });
        
        onAuthenticated();
      } else {
        // Sign up
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match');
          return;
        }

        if (!formData.agreeToTerms) {
          toast.error('Please agree to the Terms of Service and Privacy Policy');
          return;
        }

        // Validate password strength
        if (formData.password.length < 8) {
          toast.error('Password must be at least 8 characters long');
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              username: formData.username,
            }
          }
        });

        if (error) throw error;

        if (data.user && !data.user.email_confirmed_at) {
          toast.success('Check your email!', {
            description: 'We sent you a confirmation link to complete your registration.',
          });
        } else {
          toast.success('Account created successfully!', {
            description: 'Welcome to LOOTORY. You can now start trading.',
          });
          onAuthenticated();
        }
      }
    } catch (error: any) {
      console.error('Authentication error:', error);
      
      // Enhanced error handling with specific messages
      let errorMessage = 'An error occurred during authentication.';
      let errorTitle = 'Authentication failed';
      
      if (error.message?.includes('Invalid login credentials')) {
        errorTitle = 'Login failed';
        errorMessage = isLogin 
          ? 'Email or password is incorrect. Please check your credentials or create a new account.'
          : 'Unable to create account. Please try again.';
      } else if (error.message?.includes('User already registered')) {
        errorTitle = 'Account exists';
        errorMessage = 'An account with this email already exists. Please sign in instead.';
      } else if (error.message?.includes('Password should be at least')) {
        errorTitle = 'Weak password';
        errorMessage = 'Password must be at least 6 characters long and contain a mix of letters and numbers.';
      } else if (error.message?.includes('Unable to validate email address')) {
        errorTitle = 'Invalid email';
        errorMessage = 'Please enter a valid email address.';
      } else if (error.message?.includes('Email not confirmed')) {
        errorTitle = 'Email not verified';
        errorMessage = 'Please check your email and click the verification link before signing in.';
      } else {
        errorMessage = error.message || errorMessage;
      }

      toast.error(errorTitle, {
        description: errorMessage,
        duration: 6000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsLoading(true);
    setIsDemoMode(true);
    
    try {
      console.log('Starting demo login process...');
      
      // First, ensure demo account exists via server
      const serverResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-9adf12df/auth/create-demo`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );

      const serverResult = await serverResponse.json();
      
      if (!serverResponse.ok) {
        console.error('Server demo creation failed:', serverResult);
        throw new Error(serverResult.error || 'Failed to setup demo account');
      }

      console.log('Demo account setup result:', serverResult);

      // Small delay to ensure email confirmation has propagated
      if (serverResult.message?.includes('confirmed')) {
        console.log('Waiting for email confirmation to propagate...');
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Try to sign in with demo credentials (with retry for email confirmation timing)
      let signInData, signInError;
      let retryCount = 0;
      const maxRetries = 3;
      
      do {
        const result = await supabase.auth.signInWithPassword({
          email: demoCredentials.email,
          password: demoCredentials.password,
        });
        
        signInData = result.data;
        signInError = result.error;
        
        if (signInError?.message?.includes('Email not confirmed') && retryCount < maxRetries) {
          console.log(`Demo sign in attempt ${retryCount + 1} failed, retrying in 2 seconds...`);
          await new Promise(resolve => setTimeout(resolve, 2000));
          retryCount++;
        } else {
          break;
        }
      } while (retryCount <= maxRetries);

      if (signInError) {
        console.error('Demo sign in error after retries:', signInError);
        
        // If still getting email not confirmed after retries, provide helpful error
        if (signInError.message?.includes('Email not confirmed')) {
          throw new Error('Demo account email confirmation is taking longer than expected. Please try again in a few minutes or use manual signup with your own email.');
        }
        
        throw signInError;
      }

      console.log('Demo login successful');

      toast.success('Welcome to LOOTORY Demo!', {
        description: 'You are now signed in with demo credentials.',
      });
      
      onAuthenticated();
    } catch (error: any) {
      console.error('Demo login error:', error);
      
      let errorTitle = 'Demo login failed';
      let errorMessage = 'Unable to access demo mode. Please try manual login or signup.';
      
      if (error.message?.includes('fetch') || error.message?.includes('NetworkError')) {
        errorTitle = 'Connection failed';
        errorMessage = 'Could not connect to demo server. Please check your internet connection and try again.';
      } else if (error.message?.includes('Invalid login credentials')) {
        errorTitle = 'Demo setup failed';
        errorMessage = 'Demo account could not be configured. Please try creating your own account instead.';
      } else if (error.message?.includes('Email not confirmed') || error.message?.includes('confirmation is taking longer')) {
        errorTitle = 'Demo setup in progress';
        errorMessage = 'Demo account is being set up. Please wait a moment and try the demo button again, or use manual signup with your own email.';
      } else if (error.message?.includes('Failed to setup demo account')) {
        errorTitle = 'Demo creation failed';
        errorMessage = 'Could not create demo account. Please try manual signup instead.';
      } else if (error.message?.includes('setup incomplete')) {
        errorTitle = 'Demo processing';
        errorMessage = 'Demo account is still being processed. Please try again in a moment or create your own account.';
      }
      
      toast.error(errorTitle, {
        description: errorMessage,
        duration: 8000,
      });
    } finally {
      setIsLoading(false);
      setIsDemoMode(false);
    }
  };

  const fillDemoCredentials = () => {
    setFormData(prev => ({
      ...prev,
      email: demoCredentials.email,
      password: demoCredentials.password
    }));
    setIsLogin(true);
  };

  const handleGoogleAuth = async () => {
    setIsGoogleLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        }
      });

      if (error) throw error;

      // Note: The user will be redirected to Google, so no success message here
      // The onAuthenticated callback will be handled by the auth state listener
    } catch (error: any) {
      console.error('Google auth error:', error);
      
      // Check if it's a provider not enabled error
      if (error.message?.includes('provider is not enabled') || error.message?.includes('not configured')) {
        toast.error('Google OAuth not configured', {
          description: 'Please configure Google OAuth in your Supabase project settings. Visit: https://supabase.com/docs/guides/auth/social-login/auth-google',
          duration: 8000,
        });
      } else {
        toast.error('Google authentication failed', {
          description: error.message || 'An error occurred with Google authentication.',
        });
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      username: '',
      agreeToTerms: false
    });
    setShowPassword(false);
  };

  const resetToLogin = () => {
    setIsLogin(true);
    setShowPassword(false);
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      username: '',
      agreeToTerms: false
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="relative z-10 w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <button 
            onClick={resetToLogin}
            className="flex items-center justify-center space-x-3 mb-4 mx-auto hover:opacity-80 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-xl p-2"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              LOOTORY
            </h1>
          </button>
          <p className="text-slate-300">
            {isLogin ? 'Welcome adventurer!' : 'Join our new gaming revolution'}
          </p>
        </div>

        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center">
              {isLogin ? 'Sign In' : 'Create Account'}
            </CardTitle>
            <CardDescription className="text-slate-400 text-center">
              {isLogin 
                ? 'Access your gaming asset portfolio' 
                : 'Start trading gaming assets today'
              }
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Demo Mode Button */}
            <div className="space-y-3">
              <Button 
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white border-0 transition-all duration-200"
                type="button"
                onClick={handleDemoLogin}
                disabled={isLoading || isGoogleLoading || isDemoMode}
              >
                {isDemoMode ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Setting up demo...
                  </div>
                ) : (
                  <>
                    <Gamepad2 className="w-4 h-4 mr-2" />
                    Try Demo Mode
                  </>
                )}
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600/50 transition-all duration-200 group"
                type="button"
                onClick={handleGoogleAuth}
                disabled={isLoading || isGoogleLoading}
              >
                {isGoogleLoading ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    Connecting to Google...
                  </div>
                ) : (
                  <>
                    <Chrome className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Continue with Google
                  </>
                )}
              </Button>
            </div>

            <div className="relative">
              <Separator className="bg-slate-600" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-slate-800 px-3 text-slate-400 text-sm">or</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-white">Username</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={formData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-500"
                      required={!isLogin}
                    />
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-500"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">
                  Password
                  {!isLogin && (
                    <span className="text-xs text-slate-400 ml-2">(min. 8 characters)</span>
                  )}
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isLogin ? "Enter your password" : "Create a strong password"}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-500"
                    required
                    minLength={isLogin ? undefined : 8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-purple-500"
                      required
                    />
                  </div>
                </div>
              )}

              {!isLogin && (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => handleInputChange('agreeToTerms', checked)}
                    className="border-slate-600 data-[state=checked]:bg-purple-600"
                  />
                  <Label htmlFor="terms" className="text-sm text-slate-300">
                    I agree to the{' '}
                    <button type="button" className="text-purple-400 hover:text-purple-300 underline">
                      Terms of Service
                    </button>
                    {' '}and{' '}
                    <button type="button" className="text-purple-400 hover:text-purple-300 underline">
                      Privacy Policy
                    </button>
                  </Label>
                </div>
              )}

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 transition-all duration-200"
                disabled={isLoading || isGoogleLoading}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                    {isLogin ? 'Signing In...' : 'Creating Account...'}
                  </div>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </Button>
            </form>

            {/* Switch Auth Mode */}
            <div className="text-center space-y-2">
              <div>
                <span className="text-slate-400">
                  {isLogin ? "Don't have an account?" : 'Already have an account?'}
                </span>{' '}
                <button
                  type="button"
                  onClick={toggleAuthMode}
                  className="text-purple-400 hover:text-purple-300 font-medium"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </div>
              
              {isLogin && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="text-emerald-400 hover:text-emerald-300 text-sm underline"
                    disabled={isLoading}
                  >
                    Use demo credentials
                  </button>
                </div>
              )}
            </div>

            {/* Google OAuth Setup Note */}
            <div className="mt-4 p-3 bg-blue-900/20 rounded-lg border border-blue-800/30">
              <p className="text-xs text-blue-300">
                <strong>Setup Required:</strong> To use Google authentication, configure OAuth in your Supabase project settings.
                <br />
                <a 
                  href="https://supabase.com/docs/guides/auth/social-login/auth-google" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline"
                >
                  Setup Guide →
                </a>
              </p>
            </div>

            {/* Demo Info / Gaming Features Highlight */}
            {isLogin ? (
              <div className="mt-4 p-4 bg-emerald-900/20 rounded-lg border border-emerald-800/30">
                <h4 className="text-emerald-300 font-medium mb-2">Demo Mode Available</h4>
                <p className="text-sm text-emerald-200/80 mb-2">
                  Try LOOTORY instantly with demo mode, or create your own account to get started. 
                  Demo credentials: <span className="font-mono text-emerald-300">demo@lootory.gg</span>
                </p>
                <p className="text-xs text-emerald-300/60">
                  Note: Demo accounts are automatically created and verified for instant access.
                </p>
              </div>
            ) : (
              <div className="mt-4 p-4 bg-slate-700/30 rounded-lg border border-slate-600">
                <h4 className="text-white font-medium mb-2">What you'll get:</h4>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>• Trade gaming assets from 50+ games</li>
                  <li>• Stake LTRY tokens for up to 15.8% APY</li>
                  <li>• Vote on new game listings</li>
                  <li>• Connect Steam, Epic Games & more</li>
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 text-slate-400 text-sm">
          <p>Secure trading platform for gamers worldwide</p>
        </div>
      </div>
    </div>
  );
}
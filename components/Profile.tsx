import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { AvatarGallery } from './AvatarGallery';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Mail, 
  Lock, 
  FileCheck, 
  Wallet,
  Edit3,
  Upload,
  Check,
  X,
  AlertCircle,
  Shield,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
  Camera,
  Plus,
  Github,
  Code,
  Star
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';
import { GitHubAuth } from './GitHubAuth';
import { GitHubProfile } from './GitHubProfile';
import { type GitHubUser, type GitHubAuthResult } from '../utils/github/client';

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [email, setEmail] = useState('gamer.trader@lootory.io');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isAvatarGalleryOpen, setIsAvatarGalleryOpen] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState('https://images.unsplash.com/photo-1752486268262-6ce6b339a8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBnbGFzc2VzJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral');

  // GitHub integration state
  const [githubUser, setGithubUser] = useState<GitHubUser | null>(null);
  const [githubAccessToken, setGithubAccessToken] = useState<string | null>(null);
  const [isGithubAuthOpen, setIsGithubAuthOpen] = useState(false);

  // Available wallets that can be connected
  const availableWallets = [
    {
      id: 'metamask',
      name: 'MetaMask',
      address: '0x1234...5678',
      type: 'Ethereum',
      icon: '🦊'
    },
    {
      id: 'trust',
      name: 'Trust Wallet',
      address: '0x9876...4321',
      type: 'Multi-chain',
      icon: '🛡️'
    },
    {
      id: 'coinbase',
      name: 'Coinbase Wallet',
      address: '0xABCD...EFGH',
      type: 'Multi-chain',
      icon: '🔷'
    },
    {
      id: 'steam',
      name: 'Steam Market',
      address: 'GameMaster_Pro',
      type: 'Gaming Platform',
      icon: '🎮'
    },
    {
      id: 'epic',
      name: 'Epic Games',
      address: 'GameMaster_Pro_Epic',
      type: 'Gaming Platform',
      icon: '⚡'
    }
  ];

  // State for connected wallets
  const [connectedWallets, setConnectedWallets] = useState([
    availableWallets[0], // MetaMask connected by default
    availableWallets[1], // Trust Wallet connected by default
    availableWallets[3], // Steam Market connected by default
    availableWallets[4]  // Epic Games connected by default
  ]);

  const [isConnecting, setIsConnecting] = useState<string | null>(null);
  const [isAddWalletOpen, setIsAddWalletOpen] = useState(false);
  const [customWalletName, setCustomWalletName] = useState('');
  const [customWalletAddress, setCustomWalletAddress] = useState('');
  const [walletNameError, setWalletNameError] = useState('');
  const [walletAddressError, setWalletAddressError] = useState('');
  
  // Document upload state
  const [uploadingDocuments, setUploadingDocuments] = useState<Record<string, boolean>>({});
  const [documents, setDocuments] = useState([
    {
      id: 'identity',
      type: 'Identity Verification',
      status: 'verified',
      uploadDate: '2024-01-15',
      expiry: '2025-01-15'
    },
    {
      id: 'address',
      type: 'Proof of Address',
      status: 'verified',
      uploadDate: '2024-01-15',
      expiry: '2025-01-15'
    },
    {
      id: 'bank',
      type: 'Bank Statement',
      status: 'pending',
      uploadDate: '2024-01-20',
      expiry: null
    },
    {
      id: 'income',
      type: 'Proof of Income',
      status: 'rejected',
      uploadDate: '2024-01-18',
      expiry: null
    }
  ]);

  // Additional wallets that can be added
  const additionalWallets = [
    {
      id: 'phantom',
      name: 'Phantom',
      type: 'Solana',
      icon: '👻'
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      type: 'Multi-chain',
      icon: '🔗'
    },
    {
      id: 'battlenet',
      name: 'Battle.net',
      type: 'Gaming Platform',
      icon: '⚔️'
    },
    {
      id: 'uplay',
      name: 'Ubisoft Connect',
      type: 'Gaming Platform',
      icon: '🎯'
    },
    {
      id: 'origin',
      name: 'EA Origin',
      type: 'Gaming Platform',
      icon: '🚀'
    },
    {
      id: 'gog',
      name: 'GOG Galaxy',
      type: 'Gaming Platform',
      icon: '🌌'
    }
  ];




  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Address copied to clipboard');
  };



  // Wallet connection handlers
  const handleConnectWallet = async (walletId: string) => {
    const wallet = availableWallets.find(w => w.id === walletId);
    if (!wallet) {
      toast.error('Wallet not found. Please try again');
      return;
    }

    // Check if wallet is already connected
    if (isWalletConnected(walletId)) {
      toast.error(`${wallet.name} is already connected`);
      return;
    }

    setIsConnecting(walletId);
    
    // Simulate connection delay with potential failure
    setTimeout(() => {
      const shouldSimulateFailure = Math.random() < 0.1; // 10% chance of failure for demo
      
      if (shouldSimulateFailure) {
        setIsConnecting(null);
        
        const errorMessages = [
          `Failed to connect to ${wallet.name}. Please ensure the wallet extension is installed and unlocked`,
          `${wallet.name} connection was rejected. Please approve the connection request`,
          `Connection timeout while connecting to ${wallet.name}. Please try again`,
          `Unable to detect ${wallet.name}. Please install the wallet extension and refresh the page`
        ];
        
        const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
        toast.error(randomError);
        return;
      }
      
      // Successful connection
      setConnectedWallets(prev => [...prev, wallet]);
      setIsConnecting(null);
      toast.success(`${wallet.name} connected successfully!`);
    }, 2000);
  };

  const handleDisconnectWallet = (walletId: string) => {
    const wallet = connectedWallets.find(w => w.id === walletId);
    if (!wallet) return;

    setConnectedWallets(prev => prev.filter(w => w.id !== walletId));
    toast.success(`${wallet.name} disconnected successfully!`);
  };

  const isWalletConnected = (walletId: string) => {
    return connectedWallets.some(w => w.id === walletId);
  };

  // Wallet validation utility functions
  const validateWalletAddress = (address: string, walletType?: string) => {
    if (!address || !address.trim()) {
      return { valid: false, error: 'Wallet address is required' };
    }

    // Remove whitespace
    const cleanAddress = address.trim();

    // Check for minimum length
    if (cleanAddress.length < 3) {
      return { valid: false, error: 'Wallet address is too short' };
    }

    // Gaming platform validations
    if (walletType === 'Gaming Platform') {
      // Gaming usernames should be alphanumeric with underscores/dashes
      if (!/^[a-zA-Z0-9_-]{3,30}$/.test(cleanAddress)) {
        return { 
          valid: false, 
          error: 'Gaming username must be 3-30 characters and contain only letters, numbers, underscores, or dashes' 
        };
      }
    } else {
      // Crypto wallet validations
      if (cleanAddress.startsWith('0x')) {
        // Ethereum-style address
        if (!/^0x[a-fA-F0-9]{40}$/.test(cleanAddress)) {
          return { 
            valid: false, 
            error: 'Invalid Ethereum address format. Must be 42 characters starting with 0x' 
          };
        }
      } else if (/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(cleanAddress)) {
        // Bitcoin address format
        return { valid: true };
      } else if (/^[a-zA-Z0-9]{32,44}$/.test(cleanAddress)) {
        // Other crypto address formats (Solana, etc.)
        return { valid: true };
      } else {
        return { 
          valid: false, 
          error: 'Invalid wallet address format. Please enter a valid cryptocurrency wallet address' 
        };
      }
    }

    return { valid: true };
  };

  const validateWalletName = (name: string) => {
    if (!name || !name.trim()) {
      return { valid: false, error: 'Wallet name is required' };
    }

    const cleanName = name.trim();
    
    if (cleanName.length < 2) {
      return { valid: false, error: 'Wallet name must be at least 2 characters long' };
    }

    if (cleanName.length > 50) {
      return { valid: false, error: 'Wallet name must be less than 50 characters' };
    }

    // Check for invalid characters
    if (!/^[a-zA-Z0-9\s_-]+$/.test(cleanName)) {
      return { 
        valid: false, 
        error: 'Wallet name can only contain letters, numbers, spaces, underscores, and dashes' 
      };
    }

    return { valid: true };
  };

  const handleAddCustomWallet = () => {
    // Validate wallet name
    const nameValidation = validateWalletName(customWalletName);
    if (!nameValidation.valid) {
      toast.error(nameValidation.error);
      return;
    }

    // Validate wallet address
    const addressValidation = validateWalletAddress(customWalletAddress);
    if (!addressValidation.valid) {
      toast.error(addressValidation.error);
      return;
    }

    // Check if wallet already exists
    const isDuplicate = connectedWallets.some(wallet => 
      wallet.address.toLowerCase() === customWalletAddress.trim().toLowerCase() ||
      wallet.name.toLowerCase() === customWalletName.trim().toLowerCase()
    );

    if (isDuplicate) {
      toast.error('A wallet with this name or address is already connected');
      return;
    }

    // Simulate connection process with potential failure
    const shouldSimulateFailure = Math.random() < 0.15; // 15% chance of failure for demo

    if (shouldSimulateFailure) {
      toast.error('Failed to connect wallet. Please check your wallet information and try again');
      return;
    }

    const newWallet = {
      id: `custom_${Date.now()}`,
      name: customWalletName.trim(),
      address: customWalletAddress.trim(),
      type: 'Custom',
      icon: '🔗'
    };

    setConnectedWallets(prev => [...prev, newWallet]);
    setCustomWalletName('');
    setCustomWalletAddress('');
    setWalletNameError('');
    setWalletAddressError('');
    setIsAddWalletOpen(false);
    toast.success(`${customWalletName.trim()} connected successfully!`);
  };

  // Real-time validation handlers
  const handleWalletNameChange = (value: string) => {
    setCustomWalletName(value);
    
    if (value.trim()) {
      const validation = validateWalletName(value);
      setWalletNameError(validation.valid ? '' : validation.error);
    } else {
      setWalletNameError('');
    }
  };

  const handleWalletAddressChange = (value: string) => {
    setCustomWalletAddress(value);
    
    if (value.trim()) {
      const validation = validateWalletAddress(value);
      setWalletAddressError(validation.valid ? '' : validation.error);
    } else {
      setWalletAddressError('');
    }
  };

  // Reset validation errors when dialog closes
  const handleCloseAddWallet = () => {
    setIsAddWalletOpen(false);
    setCustomWalletName('');
    setCustomWalletAddress('');
    setWalletNameError('');
    setWalletAddressError('');
  };

  // GitHub integration handlers
  const handleGitHubAuthSuccess = (result: GitHubAuthResult) => {
    if (result.success && result.user) {
      setGithubUser(result.user);
      setGithubAccessToken(result.access_token || null);
      setIsGithubAuthOpen(false);
      toast.success('GitHub account connected successfully!', {
        description: `Welcome, ${result.user.name || result.user.login}!`
      });
    }
  };

  const handleGitHubDisconnect = () => {
    setGithubUser(null);
    setGithubAccessToken(null);
    toast.success('GitHub account disconnected');
  };

  const handleAddPresetWallet = (walletId: string) => {
    const wallet = additionalWallets.find(w => w.id === walletId);
    if (!wallet) {
      toast.error('Wallet not found. Please try again');
      return;
    }

    // Check if wallet is already connected
    if (isWalletConnected(walletId)) {
      toast.error(`${wallet.name} is already connected`);
      return;
    }

    // Simulate connection process with potential failure
    const shouldSimulateFailure = Math.random() < 0.12; // 12% chance of failure for demo

    if (shouldSimulateFailure) {
      const errorMessages = [
        `Failed to connect to ${wallet.name}. Please ensure the wallet is installed and unlocked`,
        `Connection to ${wallet.name} was rejected. Please try again`,
        `${wallet.name} connection timeout. Please check your network and try again`,
        `Unable to establish connection with ${wallet.name}. Please verify your wallet settings`
      ];
      
      const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
      toast.error(randomError);
      return;
    }

    // Generate a mock address for the wallet
    const mockAddress = wallet.type === 'Gaming Platform' 
      ? `User_${Math.random().toString(36).substr(2, 8)}`
      : `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`;

    const newWallet = {
      ...wallet,
      address: mockAddress
    };

    setConnectedWallets(prev => [...prev, newWallet]);
    setIsAddWalletOpen(false);
    toast.success(`${wallet.name} connected successfully!`);
  };

  // Document upload handlers
  const handleDocumentReUpload = (documentId: string) => {
    // Create a file input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        simulateDocumentUpload(documentId, file);
      }
    };
    input.click();
  };

  const simulateDocumentUpload = (documentId: string, file: File) => {
    const doc = documents.find(d => d.id === documentId);
    if (!doc) return;

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Please upload a valid document (PDF, JPG, PNG, DOC, DOCX)');
      return;
    }

    // Start upload simulation
    setUploadingDocuments(prev => ({ ...prev, [documentId]: true }));
    toast.info(`Uploading ${doc.type}...`);

    // Simulate upload progress
    setTimeout(() => {
      // Update document status
      setDocuments(prev => prev.map(document => 
        document.id === documentId 
          ? { 
              ...document, 
              status: 'pending',
              uploadDate: new Date().toISOString().split('T')[0]
            }
          : document
      ));
      
      setUploadingDocuments(prev => ({ ...prev, [documentId]: false }));
      toast.success(`${doc.type} uploaded successfully! Document is now under review.`);
    }, 3000);
  };

  const handleNewDocumentUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.jpg,.jpeg,.png,.doc,.docx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        simulateNewDocumentUpload(file);
      }
    };
    input.click();
  };

  const simulateNewDocumentUpload = (file: File) => {
    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    // Validate file type
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Please upload a valid document (PDF, JPG, PNG, DOC, DOCX)');
      return;
    }

    // Generate document type based on file name or use a generic type
    const fileName = file.name.toLowerCase();
    let documentType = 'Additional Document';
    
    if (fileName.includes('passport') || fileName.includes('id') || fileName.includes('license')) {
      documentType = 'Additional Identity Document';
    } else if (fileName.includes('address') || fileName.includes('utility') || fileName.includes('statement')) {
      documentType = 'Additional Address Proof';
    } else if (fileName.includes('income') || fileName.includes('salary') || fileName.includes('payslip')) {
      documentType = 'Additional Income Proof';
    } else if (fileName.includes('tax') || fileName.includes('w2') || fileName.includes('1099')) {
      documentType = 'Tax Document';
    }

    // Create new document with unique ID
    const newDocumentId = `doc_${Date.now()}`;
    const newDocument = {
      id: newDocumentId,
      type: documentType,
      status: 'pending',
      uploadDate: new Date().toISOString().split('T')[0],
      expiry: null
    };

    // Start upload simulation
    setUploadingDocuments(prev => ({ ...prev, [newDocumentId]: true }));
    toast.info(`Uploading ${documentType}...`);

    // Simulate upload progress
    setTimeout(() => {
      // Add document to the list
      setDocuments(prev => [...prev, newDocument]);
      setUploadingDocuments(prev => ({ ...prev, [newDocumentId]: false }));
      toast.success(`${documentType} uploaded successfully! Document is now under review.`);
    }, 3000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-100 text-green-800 border-green-200"><Check className="w-3 h-3 mr-1" />Verified</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200"><AlertCircle className="w-3 h-3 mr-1" />Under Review</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 border-red-200"><X className="w-3 h-3 mr-1" />Rejected</Badge>;
      case 'connected':
        return <Badge className="bg-green-100 text-green-800 border-green-200"><Check className="w-3 h-3 mr-1" />Connected</Badge>;
      case 'disconnected':
        return <Badge variant="outline"><X className="w-3 h-3 mr-1" />Disconnected</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-blue-600" />
            <span>Profile Settings</span>
          </CardTitle>
          <CardDescription>Manage your account settings and security preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Avatar className="w-24 h-24">
                <AvatarImage src={currentAvatar} />
                <AvatarFallback>GM</AvatarFallback>
              </Avatar>
              <Button 
                size="sm" 
                variant="outline" 
                className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0"
                onClick={() => setIsAvatarGalleryOpen(true)}
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            <div>
              <h3 className="text-xl font-semibold">GameMaster_Pro</h3>
              <p className="text-muted-foreground">Premium Trader</p>
              <div className="flex items-center space-x-2 mt-2">
                <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                  Premium Member
                </Badge>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  Verified
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Email Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <span>Email Settings</span>
            </CardTitle>
            <CardDescription>Manage your email address and notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="flex space-x-2">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!isEditing}
                />
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit3 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Trade Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive emails about your trades</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Security Alerts</Label>
                  <p className="text-sm text-muted-foreground">Receive security-related notifications</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Marketing Updates</Label>
                  <p className="text-sm text-muted-foreground">Receive updates about new features</p>
                </div>
                <Switch />
              </div>
            </div>

            {isEditing && (
              <div className="flex space-x-2">
                <Button size="sm">Save Changes</Button>
                <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Password Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lock className="w-5 h-5 text-red-600" />
              <span>Password & Security</span>
            </CardTitle>
            <CardDescription>Update your password and security settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Current Password</Label>
              <div className="relative">
                <Input
                  id="current-password"
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-password">New Password</Label>
              <div className="relative">
                <Input
                  id="new-password"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm New Password</Label>
              <Input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Two-Factor Authentication</Label>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch />
              </div>
            </div>

            <Button className="w-full">Update Password</Button>
          </CardContent>
        </Card>

        {/* GitHub Integration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Github className="w-5 h-5 text-gray-800 dark:text-gray-200" />
              <span>GitHub Integration</span>
            </CardTitle>
            <CardDescription>Connect your GitHub profile to showcase your gaming projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!githubUser ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto">
                  <Github className="w-8 h-8 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <h3 className="font-medium mb-2">Connect GitHub Account</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Link your GitHub profile to display your gaming projects and get developer benefits.
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground mb-4">
                    <div className="text-center">
                      <Code className="w-4 h-4 mx-auto mb-1" />
                      <span>Developer Status</span>
                    </div>
                    <div className="text-center">
                      <Star className="w-4 h-4 mx-auto mb-1" />
                      <span>Project Showcase</span>
                    </div>
                    <div className="text-center">
                      <Shield className="w-4 h-4 mx-auto mb-1" />
                      <span>Trading Benefits</span>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setIsGithubAuthOpen(true)}
                    className="bg-gray-900 hover:bg-gray-800 text-white"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Connect GitHub
                  </Button>
                </div>
              </div>
            ) : (
              <GitHubProfile 
                user={githubUser}
                accessToken={githubAccessToken || undefined}
                showFullProfile={false}
                onDisconnect={handleGitHubDisconnect}
              />
            )}
          </CardContent>
        </Card>
      </div>

      {/* GitHub Full Profile - Show when connected */}
      {githubUser && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Github className="w-5 h-5" />
                <span>GitHub Developer Profile</span>
              </div>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                <Star className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            </CardTitle>
            <CardDescription>Your complete GitHub developer profile and gaming projects</CardDescription>
          </CardHeader>
          <CardContent>
            <GitHubProfile 
              user={githubUser}
              accessToken={githubAccessToken || undefined}
              showFullProfile={true}
              onDisconnect={handleGitHubDisconnect}
            />
          </CardContent>
        </Card>
      )}

      {/* Document Validation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileCheck className="w-5 h-5 text-green-600" />
            <span>Document Validation</span>
          </CardTitle>
          <CardDescription>Verify your identity to unlock full trading features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className={`flex items-center justify-between p-4 border rounded-lg ${
                uploadingDocuments[doc.id] ? 'bg-blue-50 border-blue-200' : 
                doc.status === 'verified' ? 'bg-green-50 border-green-200' : 
                doc.status === 'pending' ? 'bg-yellow-50 border-yellow-200' : 
                'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    uploadingDocuments[doc.id] ? 'bg-blue-100' :
                    doc.status === 'verified' ? 'bg-green-100' : 
                    doc.status === 'pending' ? 'bg-yellow-100' : 
                    'bg-red-100'
                  }`}>
                    <FileCheck className={`w-5 h-5 ${
                      uploadingDocuments[doc.id] ? 'text-blue-600' :
                      doc.status === 'verified' ? 'text-green-600' : 
                      doc.status === 'pending' ? 'text-yellow-600' : 
                      'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-medium">{doc.type}</h4>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>Uploaded: {doc.uploadDate}</span>
                      {doc.expiry && <span>• Expires: {doc.expiry}</span>}
                      {uploadingDocuments[doc.id] && (
                        <span className="text-blue-600 font-medium">• Uploading...</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {uploadingDocuments[doc.id] ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-sm text-blue-600">Uploading...</span>
                    </div>
                  ) : (
                    <>
                      {getStatusBadge(doc.status)}
                      {(doc.status === 'pending' || doc.status === 'rejected') && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDocumentReUpload(doc.id)}
                          className="border-blue-200 text-blue-600 hover:bg-blue-50"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Re-upload
                        </Button>
                      )}
                      {doc.status === 'verified' && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleDocumentReUpload(doc.id)}
                          className="border-gray-200 text-gray-600 hover:bg-gray-50"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Update
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
            
            <Button 
              variant="outline" 
              className="w-full border-dashed border-2 h-12 hover:bg-blue-50 hover:border-blue-300 transition-colors"
              onClick={handleNewDocumentUpload}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload New Document
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Connected Wallets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wallet className="w-5 h-5 text-purple-600" />
            <span>Connected Wallets</span>
          </CardTitle>
          <CardDescription>Manage wallets and gaming accounts used for trading on the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Connected Wallets */}
            {connectedWallets.map((wallet) => (
              <div key={wallet.id} className="flex items-center justify-between p-4 border rounded-lg bg-green-50/50 border-green-200">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                    {wallet.icon}
                  </div>
                  <div>
                    <h4 className="font-medium">{wallet.name}</h4>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span>{wallet.type}</span>
                      <span>•</span>
                      <span>{wallet.address}</span>
                      {wallet.type !== 'Gaming Platform' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 text-muted-foreground hover:text-foreground"
                          onClick={() => copyToClipboard(wallet.address)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    <Check className="w-3 h-3 mr-1" />
                    Connected
                  </Badge>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleDisconnectWallet(wallet.id)}
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    Disconnect
                  </Button>
                </div>
              </div>
            ))}

            {/* Available Wallets (Not Connected) */}
            {availableWallets
              .filter(wallet => !isWalletConnected(wallet.id))
              .map((wallet) => (
                <div key={wallet.id} className="flex items-center justify-between p-4 border rounded-lg bg-gray-50/50">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-lg opacity-60">
                      {wallet.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-muted-foreground">{wallet.name}</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>{wallet.type}</span>
                        <span>•</span>
                        <span>Not connected</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="outline">
                      <X className="w-3 h-3 mr-1" />
                      Disconnected
                    </Badge>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleConnectWallet(wallet.id)}
                      disabled={isConnecting === wallet.id}
                      className="border-green-200 text-green-600 hover:bg-green-50"
                    >
                      {isConnecting === wallet.id ? (
                        <div className="flex items-center">
                          <div className="w-3 h-3 border border-green-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                          Connecting...
                        </div>
                      ) : (
                        'Connect'
                      )}
                    </Button>
                  </div>
                </div>
              ))}

            {/* Add More Wallets */}
            <Dialog open={isAddWalletOpen} onOpenChange={setIsAddWalletOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="w-full border-dashed border-2 h-12 hover:bg-purple-50 hover:border-purple-300 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Wallet
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Wallet</DialogTitle>
                  <DialogDescription>
                    Connect an additional wallet or gaming account to your LOOTORY profile
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  {/* Preset Wallets */}
                  <div className="space-y-3">
                    <Label>Available Wallets</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {additionalWallets.map((wallet) => (
                        <Button
                          key={wallet.id}
                          variant="outline"
                          className="h-auto p-3 flex items-center space-x-3 justify-start"
                          onClick={() => handleAddPresetWallet(wallet.id)}
                        >
                          <span className="text-lg">{wallet.icon}</span>
                          <div className="text-left">
                            <p className="text-sm font-medium">{wallet.name}</p>
                            <p className="text-xs text-muted-foreground">{wallet.type}</p>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Custom Wallet */}
                  <div className="space-y-3">
                    <Label>Custom Wallet</Label>
                    <div className="space-y-2">
                      <Input
                        placeholder="Wallet name (e.g., My Hardware Wallet)"
                        value={customWalletName}
                        onChange={(e) => setCustomWalletName(e.target.value)}
                      />
                      <Input
                        placeholder="Wallet address or username"
                        value={customWalletAddress}
                        onChange={(e) => setCustomWalletAddress(e.target.value)}
                      />
                      <Button 
                        onClick={handleAddCustomWallet}
                        className="w-full"
                        disabled={!customWalletName.trim() || !customWalletAddress.trim()}
                      >
                        Add Custom Wallet
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Contact & Support */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-green-600" />
            <span>Contact & Support</span>
          </CardTitle>
          <CardDescription>Get help and support for your LOOTORY experience</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* General Support */}
            <div className="p-4 border rounded-lg bg-blue-50/50 border-blue-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium">General Support</h4>
                  <p className="text-sm text-muted-foreground">Questions, issues, and account help</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full border-blue-200 text-blue-600 hover:bg-blue-50"
                onClick={() => {
                  window.location.href = 'mailto:info@lootory.gg?subject=LOOTORY Support Request&body=Hi LOOTORY Team,%0D%0A%0D%0APlease describe your issue or question:%0D%0A%0D%0A';
                  toast.success('Opening email client...');
                }}
              >
                <Mail className="w-4 h-4 mr-2" />
                Email info@lootory.gg
              </Button>
            </div>

            {/* Partnership Inquiries */}
            <div className="p-4 border rounded-lg bg-purple-50/50 border-purple-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium">Partnership Inquiries</h4>
                  <p className="text-sm text-muted-foreground">Business partnerships and collaborations</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full border-purple-200 text-purple-600 hover:bg-purple-50"
                onClick={() => {
                  window.location.href = 'mailto:partnership@lootory.gg?subject=Partnership Inquiry&body=Hello LOOTORY Partnership Team,%0D%0A%0D%0ACompany/Organization:%0D%0AContact Person:%0D%0APhone Number:%0D%0A%0D%0APartnership Type:%0D%0A☐ Game Integration%0D%0A☐ Platform Integration%0D%0A☐ Marketing Partnership%0D%0A☐ Investment Opportunity%0D%0A☐ Other%0D%0A%0D%0APlease describe your partnership proposal:%0D%0A%0D%0A';
                  toast.success('Opening email client...');
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Email partnership@lootory.gg
              </Button>
            </div>
          </div>

          <Separator className="my-6" />
          
          {/* Quick Contact Info */}
          <div className="text-center space-y-2">
            <h4 className="font-medium text-muted-foreground">Quick Contact Information</h4>
            <div className="flex flex-col sm:flex-row sm:justify-center sm:space-x-6 space-y-2 sm:space-y-0 text-sm text-muted-foreground">
              <button
                className="hover:text-blue-600 transition-colors underline"
                onClick={() => {
                  navigator.clipboard.writeText('info@lootory.gg');
                  toast.success('Email copied to clipboard');
                }}
              >
                info@lootory.gg
              </button>
              <button
                className="hover:text-purple-600 transition-colors underline"
                onClick={() => {
                  navigator.clipboard.writeText('partnership@lootory.gg');
                  toast.success('Email copied to clipboard');
                }}
              >
                partnership@lootory.gg
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              Click any email to copy to clipboard
            </p>
          </div>
        </CardContent>
      </Card>

      {/* GitHub Authentication Dialog */}
      <Dialog open={isGithubAuthOpen} onOpenChange={setIsGithubAuthOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Connect GitHub Account</DialogTitle>
            <DialogDescription>
              Link your GitHub profile to showcase your gaming projects and unlock developer benefits.
            </DialogDescription>
          </DialogHeader>
          <GitHubAuth 
            onAuthSuccess={handleGitHubAuthSuccess}
            onClose={() => setIsGithubAuthOpen(false)}
            isModal={false}
          />
        </DialogContent>
      </Dialog>

      {/* Avatar Gallery Dialog */}
      <AvatarGallery 
        isOpen={isAvatarGalleryOpen}
        onClose={() => setIsAvatarGalleryOpen(false)}
        currentAvatar={currentAvatar}
        onAvatarSelect={(avatarUrl) => {
          setCurrentAvatar(avatarUrl);
          setIsAvatarGalleryOpen(false);
          toast.success('Avatar updated successfully!');
        }}
      />
    </div>
  );
}
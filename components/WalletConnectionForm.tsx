import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { AlertCircle, Plus, Wallet as WalletIcon } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface WalletConnectionFormProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWallet: (name: string, address: string) => void;
  existingWallets: Array<{ name: string; address: string; }>;
}

export function WalletConnectionForm({ isOpen, onClose, onAddWallet, existingWallets }: WalletConnectionFormProps) {
  const [walletName, setWalletName] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [nameError, setNameError] = useState('');
  const [addressError, setAddressError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateWalletName = (name: string) => {
    if (!name || !name.trim()) {
      return { valid: false, error: '❌ Wallet name is required' };
    }

    const cleanName = name.trim();
    
    if (cleanName.length < 2) {
      return { valid: false, error: '❌ Wallet name must be at least 2 characters long' };
    }

    if (cleanName.length > 50) {
      return { valid: false, error: '❌ Wallet name must be less than 50 characters' };
    }

    if (!/^[a-zA-Z0-9\s_-]+$/.test(cleanName)) {
      return { 
        valid: false, 
        error: '❌ Wallet name can only contain letters, numbers, spaces, underscores, and dashes' 
      };
    }

    // Check for duplicates
    if (existingWallets.some(w => w.name.toLowerCase() === cleanName.toLowerCase())) {
      return { valid: false, error: '❌ A wallet with this name already exists' };
    }

    return { valid: true };
  };

  const validateWalletAddress = (address: string) => {
    if (!address || !address.trim()) {
      return { valid: false, error: '❌ Wallet address is required' };
    }

    const cleanAddress = address.trim();

    if (cleanAddress.length < 3) {
      return { valid: false, error: '❌ Wallet address is too short' };
    }

    // Check for duplicates
    if (existingWallets.some(w => w.address.toLowerCase() === cleanAddress.toLowerCase())) {
      return { valid: false, error: '❌ This wallet address is already connected' };
    }

    // Ethereum address validation
    if (cleanAddress.startsWith('0x')) {
      if (!/^0x[a-fA-F0-9]{40}$/.test(cleanAddress)) {
        return { 
          valid: false, 
          error: '❌ Invalid Ethereum address format. Must be 42 characters starting with 0x' 
        };
      }
    }
    // Bitcoin address validation
    else if (/^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/.test(cleanAddress)) {
      return { valid: true };
    }
    // Other crypto addresses (Solana, etc.)
    else if (/^[a-zA-Z0-9]{32,44}$/.test(cleanAddress)) {
      return { valid: true };
    }
    // Gaming platform usernames
    else if (/^[a-zA-Z0-9_-]{3,30}$/.test(cleanAddress)) {
      return { valid: true };
    }
    else {
      return { 
        valid: false, 
        error: '❌ Invalid address format. Please enter a valid wallet address or gaming username' 
      };
    }

    return { valid: true };
  };

  // Real-time validation handlers
  const handleNameChange = (value: string) => {
    setWalletName(value);
    
    if (value.trim()) {
      const validation = validateWalletName(value);
      setNameError(validation.valid ? '' : validation.error);
    } else {
      setNameError('');
    }
  };

  const handleAddressChange = (value: string) => {
    setWalletAddress(value);
    
    if (value.trim()) {
      const validation = validateWalletAddress(value);
      setAddressError(validation.valid ? '' : validation.error);
    } else {
      setAddressError('');
    }
  };

  const handleSubmit = async () => {
    // Final validation
    const nameValidation = validateWalletName(walletName);
    const addressValidation = validateWalletAddress(walletAddress);

    if (!nameValidation.valid) {
      setNameError(nameValidation.error);
      toast.error('Please fix the wallet name');
      return;
    }

    if (!addressValidation.valid) {
      setAddressError(addressValidation.error);
      toast.error('Please fix the wallet address');
      return;
    }

    // Clear any existing errors
    setNameError('');
    setAddressError('');
    setIsSubmitting(true);

    try {
      // Simulate connection process with potential failure
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const shouldSimulateFail = Math.random() < 0.2; // 20% chance of failure
      
      if (shouldSimulateFail) {
        const errorMessages = [
          '🔌 Connection failed: Unable to establish connection with the wallet',
          '⏱️ Connection timeout: Wallet took too long to respond',
          '🔒 Connection rejected: Please unlock your wallet and try again',
          '🌐 Network error: Please check your internet connection',
          '⚠️ Wallet error: Please ensure your wallet is properly configured'
        ];
        
        const randomError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
        toast.error(randomError);
        return;
      }

      // Success
      onAddWallet(walletName.trim(), walletAddress.trim());
      toast.success(`✅ ${walletName.trim()} connected successfully!`);
      handleClose();
      
    } catch (error) {
      toast.error('❌ An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setWalletName('');
    setWalletAddress('');
    setNameError('');
    setAddressError('');
    setIsSubmitting(false);
    onClose();
  };

  const isFormValid = walletName.trim() && walletAddress.trim() && !nameError && !addressError;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <WalletIcon className="w-5 h-5 text-purple-600" />
            <span>Connect New Wallet</span>
          </DialogTitle>
          <DialogDescription>
            Add a new cryptocurrency wallet or gaming account to your profile. Make sure to enter valid information.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Wallet Name Field */}
          <div className="space-y-2">
            <Label htmlFor="wallet-name">Wallet Name *</Label>
            <Input
              id="wallet-name"
              value={walletName}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., My MetaMask, Gaming Account"
              className={nameError ? 'border-red-500 focus:ring-red-500' : ''}
            />
            {nameError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{nameError}</span>
              </div>
            )}
            {!nameError && walletName.trim() && (
              <div className="text-sm text-green-600">
                ✅ Wallet name looks good
              </div>
            )}
          </div>

          {/* Wallet Address Field */}
          <div className="space-y-2">
            <Label htmlFor="wallet-address">Wallet Address / Username *</Label>
            <Input
              id="wallet-address"
              value={walletAddress}
              onChange={(e) => handleAddressChange(e.target.value)}
              placeholder="0x... or gaming username"
              className={addressError ? 'border-red-500 focus:ring-red-500' : ''}
            />
            {addressError && (
              <div className="flex items-center space-x-1 text-sm text-red-600">
                <AlertCircle className="w-4 h-4" />
                <span>{addressError}</span>
              </div>
            )}
            {!addressError && walletAddress.trim() && (
              <div className="text-sm text-green-600">
                ✅ Address format is valid
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Supported: Ethereum (0x...), Bitcoin, Solana, and gaming platform usernames
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={!isFormValid || isSubmitting}
              className="min-w-[100px]"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Connecting...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Connect Wallet</span>
                </div>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
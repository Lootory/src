import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Upload, 
  Check, 
  Image as ImageIcon,
  Sparkles,
  Zap,
  Crown
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AvatarGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  currentAvatar: string;
  onAvatarSelect: (avatarUrl: string) => void;
}

export function AvatarGallery({ isOpen, onClose, currentAvatar, onAvatarSelect }: AvatarGalleryProps) {
  const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const predefinedAvatars = [
    {
      id: 'current',
      url: 'https://images.unsplash.com/photo-1752486268262-6ce6b339a8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBnbGFzc2VzJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU2MjQ5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Professional',
      category: 'classic',
      icon: <Crown className="w-3 h-3" />
    },
    {
      id: 'cyberpunk',
      url: 'https://images.unsplash.com/photo-1656229181541-a42184b5625c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBhdmF0YXIlMjBjeWJlcnB1bmt8ZW58MXx8fHwxNzU2MjQ5NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Cyberpunk',
      category: 'gaming',
      icon: <Zap className="w-3 h-3" />
    },
    {
      id: 'neon-gamer',
      url: 'https://images.unsplash.com/photo-1648736958748-a0978b01da0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1lciUyMHBvcnRyYWl0JTIwbmVvbnxlbnwxfHx8fDE3NTYyNDk1ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Neon Gamer',
      category: 'gaming',
      icon: <Sparkles className="w-3 h-3" />
    },
    {
      id: 'esports',
      url: 'https://images.unsplash.com/photo-1752614654887-0b8d59c076b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwcGxheWVyJTIwaGVhZHNob3R8ZW58MXx8fHwxNzU2MjQ5NTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Esports Pro',
      category: 'gaming',
      icon: <Crown className="w-3 h-3" />
    },
    {
      id: 'character',
      url: 'https://images.unsplash.com/photo-1718057948468-7f4e421be52e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjaGFyYWN0ZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTYyNDk1ODF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Game Character',
      category: 'gaming',
      icon: <Sparkles className="w-3 h-3" />
    },
    {
      id: 'tech-pro',
      url: 'https://images.unsplash.com/photo-1615843423179-bea071facf96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwcHJvZmVzc2lvbmFsJTIwYXZhdGFyfGVufDF8fHx8MTc1NjIxNDAwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Tech Professional',
      category: 'classic',
      icon: <Crown className="w-3 h-3" />
    },
    {
      id: 'futuristic',
      url: 'https://images.unsplash.com/photo-1587930708915-55a36837263b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwcG9ydHJhaXQlMjBkaWdpdGFsfGVufDF8fHx8MTc1NjI0OTU4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      label: 'Futuristic',
      category: 'gaming',
      icon: <Zap className="w-3 h-3" />
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setUploadedImage(result);
        setSelectedAvatar(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelect = () => {
    onAvatarSelect(selectedAvatar);
    onClose();
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'gaming':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">Gaming</Badge>;
      case 'classic':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Classic</Badge>;
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <ImageIcon className="w-5 h-5 text-blue-600" />
            <span>Choose Avatar</span>
          </DialogTitle>
          <DialogDescription>
            Select from our collection or upload your own custom avatar
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Predefined Avatars */}
          <div>
            <h4 className="font-medium mb-4">Gallery Collection</h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {predefinedAvatars.map((avatar) => (
                <div key={avatar.id} className="space-y-2">
                  <button
                    onClick={() => setSelectedAvatar(avatar.url)}
                    className={`relative w-full aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      selectedAvatar === avatar.url
                        ? 'border-primary ring-2 ring-primary/20'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Avatar className="w-full h-full rounded-lg">
                      <AvatarImage src={avatar.url} className="object-cover" />
                      <AvatarFallback>{avatar.label[0]}</AvatarFallback>
                    </Avatar>
                    {selectedAvatar === avatar.url && (
                      <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                        <div className="bg-primary rounded-full p-1">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      </div>
                    )}
                  </button>
                  <div className="text-center space-y-1">
                    <div className="flex items-center justify-center space-x-1">
                      {avatar.icon}
                      <span className="text-sm font-medium">{avatar.label}</span>
                    </div>
                    {getCategoryBadge(avatar.category)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Custom Upload */}
          <div>
            <h4 className="font-medium mb-4">Upload Custom Avatar</h4>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="avatar-upload"
              />
              <label
                htmlFor="avatar-upload"
                className="cursor-pointer flex flex-col items-center space-y-3"
              >
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Click to upload</p>
                  <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                </div>
              </label>
            </div>

            {uploadedImage && (
              <div className="mt-4 flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={uploadedImage} />
                  <AvatarFallback>UP</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">Custom Upload</p>
                  <p className="text-sm text-muted-foreground">Your uploaded image</p>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">
                  <Check className="w-3 h-3 mr-1" />
                  Ready
                </Badge>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button onClick={handleSelect} className="flex-1">
              <Check className="w-4 h-4 mr-2" />
              Select Avatar
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
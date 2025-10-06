import { Badge } from './ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Github, Code, Star, Verified } from 'lucide-react';
import { useGitHub, useDeveloperBenefits } from '../utils/githubContext';

interface DeveloperBadgeProps {
  size?: 'sm' | 'default' | 'lg';
  showTooltip?: boolean;
  variant?: 'full' | 'icon' | 'compact';
}

export function DeveloperBadge({ 
  size = 'default', 
  showTooltip = true, 
  variant = 'full' 
}: DeveloperBadgeProps) {
  const { user, isVerifiedDeveloper, isConnected } = useGitHub();
  const benefits = useDeveloperBenefits();

  if (!isConnected) {
    return null;
  }

  const getBadgeContent = () => {
    if (variant === 'icon') {
      return isVerifiedDeveloper ? (
        <Verified className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
      ) : (
        <Github className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
      );
    }

    if (variant === 'compact') {
      return (
        <div className="flex items-center space-x-1">
          {isVerifiedDeveloper ? (
            <Verified className={`${size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'}`} />
          ) : (
            <Github className={`${size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'}`} />
          )}
          <span className={size === 'sm' ? 'text-xs' : 'text-sm'}>
            {isVerifiedDeveloper ? 'Verified Dev' : 'Developer'}
          </span>
        </div>
      );
    }

    // Full variant
    return (
      <div className="flex items-center space-x-1">
        {isVerifiedDeveloper ? (
          <Verified className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
        ) : (
          <Github className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />
        )}
        <span className={size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'}>
          {isVerifiedDeveloper ? 'Verified Game Developer' : 'GitHub Developer'}
        </span>
      </div>
    );
  };

  const getBadgeVariant = () => {
    if (isVerifiedDeveloper) {
      return 'default'; // Purple background for verified
    }
    return 'secondary'; // Gray background for connected
  };

  const getBadgeClasses = () => {
    const baseClasses = "flex items-center";
    
    if (isVerifiedDeveloper) {
      return `${baseClasses} bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900 dark:text-purple-200 dark:border-purple-800`;
    }
    
    return `${baseClasses} bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700`;
  };

  const getTooltipContent = () => {
    if (isVerifiedDeveloper) {
      return (
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Verified className="w-4 h-4" />
            <span className="font-medium">Verified Game Developer</span>
          </div>
          <div className="text-sm space-y-1">
            <p>✓ {benefits.feeDiscountPercent}% trading fee discount</p>
            <p>✓ Priority customer support</p>
            <p>✓ Access to beta features</p>
            <p>✓ Developer showcase profile</p>
          </div>
          <div className="text-xs text-muted-foreground pt-1 border-t">
            Connected to @{user?.login}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Github className="w-4 h-4" />
          <span className="font-medium">GitHub Developer</span>
        </div>
        <div className="text-sm space-y-1">
          <p>✓ Developer profile showcase</p>
          <p>✓ Gaming project highlights</p>
          <p>• Verify developer status for more benefits</p>
        </div>
        <div className="text-xs text-muted-foreground pt-1 border-t">
          Connected to @{user?.login}
        </div>
      </div>
    );
  };

  if (!showTooltip) {
    return (
      <Badge variant={getBadgeVariant()} className={getBadgeClasses()}>
        {getBadgeContent()}
      </Badge>
    );
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant={getBadgeVariant()} className={`${getBadgeClasses()} cursor-help`}>
            {getBadgeContent()}
          </Badge>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="max-w-xs">
          {getTooltipContent()}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// Helper component for displaying developer stats
export function DeveloperStats() {
  const { user, isVerifiedDeveloper } = useGitHub();
  const benefits = useDeveloperBenefits();

  if (!user) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
      <div>
        <div className="text-2xl font-bold text-blue-600">{user.public_repos}</div>
        <div className="text-sm text-muted-foreground">Repositories</div>
      </div>
      <div>
        <div className="text-2xl font-bold text-yellow-600">
          {/* This would be calculated from actual repo data */}
          {Math.floor(user.public_repos * 5.2)}
        </div>
        <div className="text-sm text-muted-foreground">Total Stars</div>
      </div>
      <div>
        <div className="text-2xl font-bold text-green-600">{user.followers}</div>
        <div className="text-sm text-muted-foreground">Followers</div>
      </div>
      <div>
        <div className="text-2xl font-bold text-purple-600">
          {benefits.feeDiscountPercent}%
        </div>
        <div className="text-sm text-muted-foreground">Fee Discount</div>
      </div>
    </div>
  );
}
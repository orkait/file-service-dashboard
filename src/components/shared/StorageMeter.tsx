import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { AlertCircle, TrendingUp } from 'lucide-react';
import PermissionGate from './PermissionGate';

interface StorageMeterProps {
  used: number;
  quota: number;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

export default function StorageMeter({ used, quota, className = '' }: StorageMeterProps) {
  const percentage = (used / quota) * 100;
  const isNearLimit = percentage >= 80;
  const isAtLimit = percentage >= 95;
  
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">Storage Used</span>
        <span className="text-muted-foreground">
          {formatBytes(used)} / {formatBytes(quota)}
        </span>
      </div>
      
      <Progress 
        value={percentage} 
        className="h-2"
        aria-label={`Storage usage: ${percentage.toFixed(1)}%`}
      />
      
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{percentage.toFixed(1)}% used</span>
        {isAtLimit && (
          <span className="flex items-center gap-1 text-destructive font-medium">
            <AlertCircle className="h-3 w-3" />
            Storage full
          </span>
        )}
        {isNearLimit && !isAtLimit && (
          <span className="flex items-center gap-1 text-orange-500 font-medium">
            <AlertCircle className="h-3 w-3" />
            Near limit
          </span>
        )}
      </div>
      
      {(isNearLimit || isAtLimit) && (
        <div className="flex gap-2 pt-2">
          <PermissionGate requires="admin">
            <Button 
              size="sm" 
              variant="outline"
              className="flex-1"
              aria-label="Upgrade storage plan"
            >
              <TrendingUp className="mr-1 h-3 w-3" />
              Upgrade
            </Button>
          </PermissionGate>
          <PermissionGate requires={['admin', 'editor']}>
            <Button 
              size="sm" 
              variant="outline"
              className="flex-1"
              aria-label="Clean up old files"
            >
              Clean Up
            </Button>
          </PermissionGate>
        </div>
      )}
    </div>
  );
}

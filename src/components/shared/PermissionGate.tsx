import { ReactNode } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import useAuthStore from '@/stores/authStore';
import { hasPermission, getPermissionTooltip, PERMISSIONS } from '@/lib/permissions';
import type { Role } from '@/types';

interface PermissionGateProps {
  requires: Role | Role[] | keyof typeof PERMISSIONS;
  children: ReactNode;
  fallback?: ReactNode;
  showDisabled?: boolean;
  disabledTooltip?: string;
}

export default function PermissionGate({
  requires,
  children,
  fallback,
  showDisabled = true,
  disabledTooltip,
}: PermissionGateProps) {
  const currentRole = useAuthStore((state) => state.currentRole);
  
  // Determine required roles
  let requiredRoles: Role | Role[];
  let tooltipText: string;
  
  if (typeof requires === 'string' && requires in PERMISSIONS) {
    requiredRoles = PERMISSIONS[requires as keyof typeof PERMISSIONS];
    tooltipText = disabledTooltip || getPermissionTooltip(requires as keyof typeof PERMISSIONS);
  } else {
    requiredRoles = requires as Role | Role[];
    tooltipText = disabledTooltip || 'Insufficient permissions';
  }
  
  const hasAccess = hasPermission(currentRole, requiredRoles);
  
  // If user has access, render children normally
  if (hasAccess) {
    return <>{children}</>;
  }
  
  // If fallback provided, use it
  if (fallback) {
    return <>{fallback}</>;
  }
  
  // If showDisabled is true, render disabled version with tooltip
  if (showDisabled) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="inline-block">
              <div 
                className="pointer-events-none opacity-50"
                aria-disabled="true"
                aria-label={tooltipText}
              >
                {children}
              </div>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{tooltipText}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
  
  // Otherwise, render nothing
  return null;
}

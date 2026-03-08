import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Shield, ShieldCheck, Eye, Crown } from 'lucide-react';
import useAuthStore from '@/stores/authStore';
import type { Role } from '@/types';

const roleIcons: Record<Role, typeof Shield> = {
  owner: Crown,
  editor: ShieldCheck,
  viewer: Eye,
};

const roleLabels: Record<Role, string> = {
  owner: 'Owner',
  editor: 'Editor',
  viewer: 'Viewer',
};

const roleDescriptions: Record<Role, string> = {
  owner: 'Full access to all features',
  editor: 'Can edit and upload files',
  viewer: 'Read-only access',
};

export default function RoleSwitcher() {
  const { currentRole, setRole } = useAuthStore();

  const handleRoleChange = (value: string) => {
    setRole(value as Role);
  };

  const Icon = roleIcons[currentRole];

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground hidden sm:inline">
        Role:
      </span>
      <Select value={currentRole} onValueChange={handleRoleChange}>
        <SelectTrigger
          className="w-[140px]"
          aria-label="Switch user role for demo"
        >
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4" />
            <SelectValue />
          </div>
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(roleLabels) as Role[]).map((role) => {
            const RoleIcon = roleIcons[role];
            return (
              <SelectItem key={role} value={role}>
                <div className="flex items-center gap-2">
                  <RoleIcon className="h-4 w-4" />
                  <div>
                    <div className="font-medium">{roleLabels[role]}</div>
                    <div className="text-xs text-muted-foreground">
                      {roleDescriptions[role]}
                    </div>
                  </div>
                </div>
              </SelectItem>
            );
          })}
        </SelectContent>
      </Select>
    </div>
  );
}

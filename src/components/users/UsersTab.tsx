import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MemberList from './MemberList';
import InviteDialog from './InviteDialog';
import PermissionGate from '@/components/shared/PermissionGate';
import type { ProjectMember } from '@/types';

export default function UsersTab() {
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [members, setMembers] = useState<ProjectMember[]>([
    {
      user: {
        id: 'user_001',
        email: 'admin@anandpal.com',
        name: 'Admin User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      },
      role: 'admin',
      joinedAt: '2024-01-01T00:00:00Z',
    },
    {
      user: {
        id: 'user_002',
        email: 'editor@anandpal.com',
        name: 'Editor User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Editor',
      },
      role: 'editor',
      joinedAt: '2024-01-15T00:00:00Z',
    },
    {
      user: {
        id: 'user_003',
        email: 'viewer@anandpal.com',
        name: 'Viewer User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Viewer',
      },
      role: 'viewer',
      joinedAt: '2024-02-01T00:00:00Z',
    },
  ]);

  const handleInvite = (email: string, role: 'admin' | 'editor' | 'viewer') => {
    // Mock invite - in real app, this would send an API request
    const newMember: ProjectMember = {
      user: {
        id: `user_${Date.now()}`,
        email,
        name: email.split('@')[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      },
      role,
      joinedAt: new Date().toISOString(),
    };
    setMembers([...members, newMember]);
    setInviteDialogOpen(false);
  };

  const handleRoleChange = (userId: string, newRole: 'admin' | 'editor' | 'viewer') => {
    setMembers(
      members.map((member) =>
        member.user.id === userId ? { ...member, role: newRole } : member
      )
    );
  };

  const handleRemove = (userId: string) => {
    setMembers(members.filter((member) => member.user.id !== userId));
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Team Members</h2>
          <p className="text-muted-foreground mt-1">
            Manage project access and roles
          </p>
        </div>
        <PermissionGate requires="USER_INVITE">
          <Button onClick={() => setInviteDialogOpen(true)}>
            <UserPlus className="h-4 w-4 mr-2" />
            Invite Member
          </Button>
        </PermissionGate>
      </div>

      <MemberList
        members={members}
        onRoleChange={handleRoleChange}
        onRemove={handleRemove}
      />

      <InviteDialog
        open={inviteDialogOpen}
        onClose={() => setInviteDialogOpen(false)}
        onInvite={handleInvite}
      />
    </div>
  );
}

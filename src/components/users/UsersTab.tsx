import { useState, useEffect } from 'react';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import MemberList from './MemberList';
import InviteDialog from './InviteDialog';
import PermissionGate from '@/components/shared/PermissionGate';
import useProjectStore from '@/stores/projectStore';
import type { ProjectMember } from '@/types';
import { getMembers, inviteMember, removeMember, type BackendMember } from '@/lib/api';

function mapBackendMember(m: BackendMember): ProjectMember {
  return {
    id: m.id,
    projectId: m.project_id,
    clientId: m.client_id,
    role: m.role as 'owner' | 'editor' | 'viewer',
    invitedBy: m.invited_by,
    createdAt: m.created_at,
  };
}

export default function UsersTab() {
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [loading, setLoading] = useState(true);
  const { project } = useProjectStore();

  useEffect(() => {
    if (project) {
      loadMembers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  const loadMembers = async () => {
    if (!project) return;
    try {
      const backendMembers = await getMembers(project.id);
      setMembers(backendMembers.map(mapBackendMember));
    } catch (error) {
      console.error('Failed to load members:', error);
      toast.error('Failed to load team members');
    } finally {
      setLoading(false);
    }
  };

  const handleInvite = async (email: string, role: 'owner' | 'editor' | 'viewer') => {
    if (!project) return;
    try {
      const newMember = await inviteMember(project.id, email, role);
      setMembers([...members, mapBackendMember(newMember)]);
      setInviteDialogOpen(false);
      toast.success(`Invited ${email}`);
    } catch (error: unknown) {
      console.error('Failed to invite member:', error);
      const msg = (error as { response?: { data?: { error?: string } } })?.response?.data?.error;
      toast.error(msg || 'Failed to invite member');
    }
  };

  const handleRoleChange = (_memberId: string, _newRole: 'owner' | 'editor' | 'viewer') => {
    // Backend doesn't have a role update endpoint yet
    toast.info('Role change is not supported yet');
  };

  const handleRemove = async (memberId: string) => {
    if (!project) return;
    try {
      await removeMember(project.id, memberId);
      setMembers(members.filter((m) => m.id !== memberId));
      toast.success('Member removed');
    } catch (error: unknown) {
      console.error('Failed to remove member:', error);
      const msg = (error as { response?: { data?: { error?: string } } })?.response?.data?.error;
      toast.error(msg || 'Failed to remove member');
    }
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

      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <MemberList
          members={members}
          onRoleChange={handleRoleChange}
          onRemove={handleRemove}
        />
      )}

      <InviteDialog
        open={inviteDialogOpen}
        onClose={() => setInviteDialogOpen(false)}
        onInvite={handleInvite}
      />
    </div>
  );
}

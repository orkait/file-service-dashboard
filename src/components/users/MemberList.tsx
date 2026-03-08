import { Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { ProjectMember, Role } from '@/types';
import { format } from 'date-fns';
import useAuthStore from '@/stores/authStore';
import PermissionGate from '@/components/shared/PermissionGate';

interface MemberListProps {
  members: ProjectMember[];
  onRoleChange: (memberId: string, role: Role) => void;
  onRemove: (memberId: string) => void;
}

export default function MemberList({ members, onRoleChange, onRemove }: MemberListProps) {
  const { user: currentUser } = useAuthStore();

  const getRoleBadge = (role: Role) => {
    const colors: Record<string, string> = {
      owner: 'bg-amber-500',
      editor: 'bg-blue-500',
      viewer: 'bg-gray-500',
    };
    return (
      <Badge variant="default" className={colors[role] || 'bg-gray-500'}>
        {role}
      </Badge>
    );
  };

  const isSelf = (clientId: string) => currentUser?.id === clientId;

  const displayName = (member: ProjectMember) =>
    member.clientEmail || member.clientId.substring(0, 8);

  const initials = (member: ProjectMember) => {
    if (member.clientName) return member.clientName.substring(0, 2).toUpperCase();
    return member.clientId.substring(0, 2).toUpperCase();
  };

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => {
            const isCurrentUser = isSelf(member.clientId);

            return (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {initials(member)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">
                        {member.clientName || member.clientId.substring(0, 8)}
                      </p>
                      {isCurrentUser && (
                        <Badge variant="outline" className="text-xs">You</Badge>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{displayName(member)}</TableCell>
                <TableCell>
                  <PermissionGate requires="USER_MANAGE">
                    {isCurrentUser || member.role === 'owner' ? (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="inline-block">
                              {getRoleBadge(member.role)}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{isCurrentUser ? 'You cannot change your own role' : 'Owner role cannot be changed'}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : (
                      <Select
                        value={member.role}
                        onValueChange={(value) =>
                          onRoleChange(member.id, value as Role)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="editor">Editor</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </PermissionGate>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {format(new Date(member.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <PermissionGate requires="USER_REMOVE">
                    {isCurrentUser || member.role === 'owner' ? (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" disabled>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{isCurrentUser ? 'You cannot remove yourself' : 'Cannot remove the owner'}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemove(member.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </PermissionGate>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

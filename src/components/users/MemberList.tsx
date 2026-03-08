import { Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  onRoleChange: (userId: string, role: Role) => void;
  onRemove: (userId: string) => void;
}

export default function MemberList({ members, onRoleChange, onRemove }: MemberListProps) {
  const { user: currentUser } = useAuthStore();

  const getRoleBadge = (role: Role) => {
    const colors = {
      admin: 'bg-purple-500',
      editor: 'bg-blue-500',
      viewer: 'bg-gray-500',
    };
    return (
      <Badge variant="default" className={colors[role]}>
        {role}
      </Badge>
    );
  };

  const isSelf = (userId: string) => currentUser?.id === userId;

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
            const isCurrentUser = isSelf(member.user.id);
            
            return (
              <TableRow key={member.user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={member.user.avatar} alt={member.user.name} />
                      <AvatarFallback>
                        {member.user.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{member.user.name}</p>
                      {isCurrentUser && (
                        <Badge variant="outline" className="text-xs">You</Badge>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{member.user.email}</TableCell>
                <TableCell>
                  <PermissionGate requires="USER_MANAGE">
                    {isCurrentUser ? (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="inline-block">
                              {getRoleBadge(member.role)}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>You cannot change your own role</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : (
                      <Select
                        value={member.role}
                        onValueChange={(value) =>
                          onRoleChange(member.user.id, value as Role)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="editor">Editor</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </PermissionGate>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {format(new Date(member.joinedAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <PermissionGate requires="USER_REMOVE">
                    {isCurrentUser ? (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" disabled>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>You cannot remove yourself</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    ) : (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemove(member.user.id)}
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

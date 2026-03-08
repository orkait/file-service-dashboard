import { Copy, MoreVertical, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import type { APIKey } from '@/types';
import { format } from 'date-fns';
import PermissionGate from '@/components/shared/PermissionGate';

interface KeyTableProps {
  keys: APIKey[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function KeyTable({ keys, onToggle, onDelete }: KeyTableProps) {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const getPermissionBadges = (permissions: string[]) => {
    const colors: Record<string, string> = {
      read: 'bg-blue-500',
      write: 'bg-green-500',
      delete: 'bg-red-500',
    };

    return permissions.map((perm) => (
      <Badge key={perm} variant="default" className={`${colors[perm]} text-xs`}>
        {perm}
      </Badge>
    ));
  };

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Key Prefix</TableHead>
            <TableHead>Permissions</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Last Used</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {keys.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                No API keys yet. Create one to get started.
              </TableCell>
            </TableRow>
          ) : (
            keys.map((key) => (
              <TableRow key={key.id}>
                <TableCell className="font-medium">{key.name}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                      {key.keyPrefix}...
                    </code>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => copyToClipboard(key.keyPrefix)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    {getPermissionBadges(key.permissions)}
                  </div>
                </TableCell>
                <TableCell>
                  <PermissionGate requires="API_KEY_MANAGE">
                    <Switch
                      checked={key.isActive}
                      onCheckedChange={() => onToggle(key.id)}
                      aria-label={`Toggle ${key.name}`}
                    />
                  </PermissionGate>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {key.lastUsedAt
                    ? format(new Date(key.lastUsedAt), 'MMM d, yyyy')
                    : 'Never'}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {format(new Date(key.createdAt), 'MMM d, yyyy')}
                </TableCell>
                <TableCell className="text-right">
                  <PermissionGate requires="API_KEY_DELETE">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => copyToClipboard(key.keyPrefix)}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Prefix
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => onDelete(key.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </PermissionGate>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

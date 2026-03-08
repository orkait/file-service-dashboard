import { useState } from 'react';
import { Calendar } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import type { APIKey } from '@/types';

interface CreateKeyDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: (key: Omit<APIKey, 'id' | 'keyPrefix' | 'fullKey' | 'createdAt'>) => void;
}

export default function CreateKeyDialog({
  open,
  onClose,
  onCreate,
}: CreateKeyDialogProps) {
  const [name, setName] = useState('');
  const [permissions, setPermissions] = useState<('read' | 'write' | 'delete')[]>(['read']);
  const [expiresAt, setExpiresAt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onCreate({
      name,
      permissions,
      enabled: true,
      expiresAt: expiresAt || undefined,
    });

    // Reset form
    setName('');
    setPermissions(['read']);
    setExpiresAt('');
  };

  const togglePermission = (perm: 'read' | 'write' | 'delete') => {
    setPermissions((prev) =>
      prev.includes(perm)
        ? prev.filter((p) => p !== perm)
        : [...prev, perm]
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create API Key</DialogTitle>
          <DialogDescription>
            Generate a new API key for programmatic access to this project
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Key Name */}
          <div className="space-y-2">
            <Label htmlFor="key-name">Key Name</Label>
            <Input
              id="key-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Production API Key"
              required
            />
          </div>

          {/* Permissions */}
          <div className="space-y-2">
            <Label>Permissions</Label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="perm-read"
                  checked={permissions.includes('read')}
                  onCheckedChange={() => togglePermission('read')}
                />
                <Label htmlFor="perm-read" className="cursor-pointer">
                  Read - List and download files
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="perm-write"
                  checked={permissions.includes('write')}
                  onCheckedChange={() => togglePermission('write')}
                />
                <Label htmlFor="perm-write" className="cursor-pointer">
                  Write - Upload and update files
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox
                  id="perm-delete"
                  checked={permissions.includes('delete')}
                  onCheckedChange={() => togglePermission('delete')}
                />
                <Label htmlFor="perm-delete" className="cursor-pointer">
                  Delete - Remove files
                </Label>
              </div>
            </div>
          </div>

          {/* Expiration (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="expires-at" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Expiration Date (Optional)
            </Label>
            <Input
              id="expires-at"
              type="date"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            <p className="text-xs text-muted-foreground">
              Leave empty for no expiration
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name || permissions.length === 0}>
              Generate Key
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

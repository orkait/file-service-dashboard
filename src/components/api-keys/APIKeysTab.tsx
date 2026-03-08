import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import KeyTable from './KeyTable';
import CreateKeyDialog from './CreateKeyDialog';
import ShowKeyOnceDialog from './ShowKeyOnceDialog';
import PermissionGate from '@/components/shared/PermissionGate';
import type { APIKey } from '@/types';

export default function APIKeysTab() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newKey, setNewKey] = useState<APIKey | null>(null);
  const [keys, setKeys] = useState<APIKey[]>([
    {
      id: 'key_001',
      name: 'Production API Key',
      keyPrefix: 'proj_a1b2c3d4',
      permissions: ['read', 'write'],
      enabled: true,
      lastUsedAt: '2024-02-01T10:30:00Z',
      createdAt: '2024-01-15T08:00:00Z',
    },
    {
      id: 'key_002',
      name: 'Development Key',
      keyPrefix: 'proj_e5f6g7h8',
      permissions: ['read'],
      enabled: true,
      createdAt: '2024-01-20T14:00:00Z',
    },
  ]);

  const handleCreateKey = (keyData: Omit<APIKey, 'id' | 'keyPrefix' | 'fullKey' | 'createdAt'>) => {
    // Generate mock key
    const fullKey = `proj_${Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('')}`;
    
    const newApiKey: APIKey = {
      id: `key_${Date.now()}`,
      keyPrefix: fullKey.substring(0, 16),
      fullKey,
      createdAt: new Date().toISOString(),
      ...keyData,
    };

    setKeys([...keys, newApiKey]);
    setNewKey(newApiKey);
    setCreateDialogOpen(false);
  };

  const handleToggleKey = (id: string) => {
    setKeys(keys.map((key) =>
      key.id === id ? { ...key, enabled: !key.enabled } : key
    ));
  };

  const handleDeleteKey = (id: string) => {
    setKeys(keys.filter((key) => key.id !== id));
  };

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">API Keys</h2>
          <p className="text-muted-foreground mt-1">
            Manage project-scoped API keys for programmatic access
          </p>
        </div>
        <PermissionGate requires="API_KEY_CREATE">
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create API Key
          </Button>
        </PermissionGate>
      </div>

      <KeyTable
        keys={keys}
        onToggle={handleToggleKey}
        onDelete={handleDeleteKey}
      />

      <CreateKeyDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onCreate={handleCreateKey}
      />

      <ShowKeyOnceDialog
        apiKey={newKey}
        open={newKey !== null}
        onClose={() => setNewKey(null)}
      />
    </div>
  );
}

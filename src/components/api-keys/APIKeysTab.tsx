import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import KeyTable from './KeyTable';
import CreateKeyDialog from './CreateKeyDialog';
import ShowKeyOnceDialog from './ShowKeyOnceDialog';
import PermissionGate from '@/components/shared/PermissionGate';
import useProjectStore from '@/stores/projectStore';
import type { APIKey } from '@/types';
import { getAPIKeys, createAPIKey, revokeAPIKey, type BackendAPIKey } from '@/lib/api';

function mapBackendKey(k: BackendAPIKey, fullKey?: string): APIKey {
  return {
    id: k.id,
    name: k.name,
    keyPrefix: k.key_prefix,
    fullKey,
    projectId: k.project_id,
    permissions: k.permissions,
    isActive: k.is_active,
    lastUsedAt: k.last_used_at,
    createdAt: k.created_at,
    expiresAt: k.expires_at,
  };
}

export default function APIKeysTab() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newKey, setNewKey] = useState<APIKey | null>(null);
  const [keys, setKeys] = useState<APIKey[]>([]);
  const [loading, setLoading] = useState(true);
  const { project } = useProjectStore();

  useEffect(() => {
    loadKeys();
  }, []);

  const loadKeys = async () => {
    try {
      const backendKeys = await getAPIKeys();
      setKeys(backendKeys.map(k => mapBackendKey(k)));
    } catch (error) {
      console.error('Failed to load API keys:', error);
      toast.error('Failed to load API keys');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateKey = async (keyData: { name: string; permissions: string[] }) => {
    if (!project) return;
    try {
      const result = await createAPIKey(
        project.id,
        keyData.name,
        keyData.permissions,
      );
      const mapped = mapBackendKey(result.details, result.api_key);
      setKeys([...keys, mapped]);
      setNewKey(mapped);
      setCreateDialogOpen(false);
      toast.success('API key created');
    } catch (error) {
      console.error('Failed to create API key:', error);
      toast.error('Failed to create API key');
    }
  };

  const handleToggleKey = (_id: string) => {
    // Backend doesn't have a toggle endpoint — API keys can only be revoked
    toast.info('API keys can only be revoked, not toggled');
  };

  const handleDeleteKey = async (id: string) => {
    try {
      await revokeAPIKey(id);
      setKeys(keys.filter((key) => key.id !== id));
      toast.success('API key revoked');
    } catch (error) {
      console.error('Failed to revoke API key:', error);
      toast.error('Failed to revoke API key');
    }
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

      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <KeyTable
          keys={keys}
          onToggle={handleToggleKey}
          onDelete={handleDeleteKey}
        />
      )}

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

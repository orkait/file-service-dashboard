import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';

// Mock axios before importing api module
vi.mock('axios', () => {
  const mockAxios: Record<string, unknown> = {
    create: vi.fn(() => mockAxios),
    get: vi.fn(),
    post: vi.fn(),
    delete: vi.fn(),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
    defaults: { headers: { common: {} } },
  };
  return { default: mockAxios };
});

// Import after mock
import {
  login,
  register,
  getProjects,
  getProject,
  getAssets,
  deleteAsset,
  getAPIKeys,
  createAPIKey,
  revokeAPIKey,
  getMembers,
  inviteMember,
  removeMember,
  getFolders,
} from '@/lib/api';

const api = axios as unknown as {
  get: ReturnType<typeof vi.fn>;
  post: ReturnType<typeof vi.fn>;
  delete: ReturnType<typeof vi.fn>;
  create: ReturnType<typeof vi.fn>;
};

beforeEach(() => {
  vi.clearAllMocks();
});

// ── Auth ──

describe('login', () => {
  it('calls POST /auth/login with email and password', async () => {
    const mockResponse = {
      data: {
        client: { id: 'c1', name: 'Test', email: 'test@test.com', status: 'active', created_at: '', updated_at: '' },
        access_token: 'at-123',
        refresh_token: 'rt-123',
      },
    };
    api.post.mockResolvedValue(mockResponse);

    const result = await login('test@test.com', 'pass123');

    expect(api.post).toHaveBeenCalledWith('/auth/login', { email: 'test@test.com', password: 'pass123' });
    expect(result.access_token).toBe('at-123');
    expect(result.client.id).toBe('c1');
  });
});

describe('register', () => {
  it('calls POST /auth/register with name, email, password', async () => {
    const mockResponse = {
      data: {
        client: { id: 'c2', name: 'New', email: 'new@test.com', status: 'active', created_at: '', updated_at: '' },
        access_token: 'at-456',
        refresh_token: 'rt-456',
      },
    };
    api.post.mockResolvedValue(mockResponse);

    const result = await register('New', 'new@test.com', 'pass456');

    expect(api.post).toHaveBeenCalledWith('/auth/register', { name: 'New', email: 'new@test.com', password: 'pass456' });
    expect(result.access_token).toBe('at-456');
  });
});

// ── Projects ──

describe('getProjects', () => {
  it('calls GET /api/projects', async () => {
    const projects = [
      { id: 'p1', client_id: 'c1', name: 'Proj1', created_at: '', updated_at: '' },
    ];
    api.get.mockResolvedValue({ data: projects });

    const result = await getProjects();

    expect(api.get).toHaveBeenCalledWith('/api/projects');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('p1');
  });
});

describe('getProject', () => {
  it('calls GET /api/projects/:id', async () => {
    const project = { id: 'p1', client_id: 'c1', name: 'Proj1', created_at: '', updated_at: '' };
    api.get.mockResolvedValue({ data: project });

    const result = await getProject('p1');

    expect(api.get).toHaveBeenCalledWith('/api/projects/p1');
    expect(result.name).toBe('Proj1');
  });
});

// ── Assets ──

describe('getAssets', () => {
  it('calls GET /api/assets with project_id', async () => {
    const assets = [
      {
        id: 'a1', client_id: 'c1', project_id: 'p1', folder_path: '/',
        filename: 'f.txt', original_filename: 'f.txt', file_size: 100,
        s3_key: 'k', version: 1, is_latest: true, created_at: '', updated_at: '',
      },
    ];
    api.get.mockResolvedValue({ data: assets });

    const result = await getAssets('p1');

    expect(api.get).toHaveBeenCalledWith('/api/assets', { params: { project_id: 'p1' } });
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('a1');
  });

  it('passes folder_path when provided', async () => {
    api.get.mockResolvedValue({ data: [] });

    await getAssets('p1', '/docs');

    expect(api.get).toHaveBeenCalledWith('/api/assets', {
      params: { project_id: 'p1', folder_path: '/docs' },
    });
  });
});

describe('deleteAsset', () => {
  it('calls DELETE /api/assets/:id', async () => {
    api.delete.mockResolvedValue({ data: { message: 'asset deleted' } });

    const result = await deleteAsset('a1');

    expect(api.delete).toHaveBeenCalledWith('/api/assets/a1');
    expect(result.message).toBe('asset deleted');
  });
});

describe('getFolders', () => {
  it('calls GET /api/folders with project_id', async () => {
    api.get.mockResolvedValue({ data: { folders: ['/', '/docs/'] } });

    const result = await getFolders('p1');

    expect(api.get).toHaveBeenCalledWith('/api/folders', { params: { project_id: 'p1' } });
    expect(result.folders).toEqual(['/', '/docs/']);
  });
});

// ── API Keys ──

describe('getAPIKeys', () => {
  it('calls GET /api/api-keys', async () => {
    const keys = [
      { id: 'k1', client_id: 'c1', key_prefix: 'orka-...', name: 'Test', permissions: ['read'], is_active: true, created_at: '' },
    ];
    api.get.mockResolvedValue({ data: keys });

    const result = await getAPIKeys();

    expect(api.get).toHaveBeenCalledWith('/api/api-keys');
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Test');
  });
});

describe('createAPIKey', () => {
  it('calls POST /api/api-keys with project_id and name', async () => {
    const mockResponse = {
      data: {
        api_key: 'orka-storage-p1-abc123',
        details: { id: 'k2', client_id: 'c1', key_prefix: 'orka-...', name: 'Prod', permissions: ['read', 'write'], is_active: true, created_at: '' },
      },
    };
    api.post.mockResolvedValue(mockResponse);

    const result = await createAPIKey('p1', 'Prod', ['read', 'write']);

    expect(api.post).toHaveBeenCalledWith('/api/api-keys', {
      project_id: 'p1',
      name: 'Prod',
      permissions: ['read', 'write'],
      expires_in_days: undefined,
    });
    expect(result.api_key).toContain('orka-storage');
    expect(result.details.name).toBe('Prod');
  });
});

describe('revokeAPIKey', () => {
  it('calls DELETE /api/api-keys/:id', async () => {
    api.delete.mockResolvedValue({ data: { message: 'API key revoked' } });

    const result = await revokeAPIKey('k1');

    expect(api.delete).toHaveBeenCalledWith('/api/api-keys/k1');
    expect(result.message).toBe('API key revoked');
  });
});

// ── Members ──

describe('getMembers', () => {
  it('calls GET /api/projects/:project_id/members', async () => {
    const members = [
      { id: 'm1', project_id: 'p1', client_id: 'c1', role: 'owner', created_at: '' },
    ];
    api.get.mockResolvedValue({ data: members });

    const result = await getMembers('p1');

    expect(api.get).toHaveBeenCalledWith('/api/projects/p1/members');
    expect(result).toHaveLength(1);
    expect(result[0].role).toBe('owner');
  });
});

describe('inviteMember', () => {
  it('calls POST /api/projects/:project_id/members', async () => {
    const member = { id: 'm2', project_id: 'p1', client_id: 'c2', role: 'editor', created_at: '' };
    api.post.mockResolvedValue({ data: member });

    const result = await inviteMember('p1', 'user@test.com', 'editor');

    expect(api.post).toHaveBeenCalledWith('/api/projects/p1/members', { email: 'user@test.com', role: 'editor' });
    expect(result.role).toBe('editor');
  });

  it('defaults role to viewer', async () => {
    api.post.mockResolvedValue({ data: { id: 'm3', project_id: 'p1', client_id: 'c3', role: 'viewer', created_at: '' } });

    await inviteMember('p1', 'user@test.com');

    expect(api.post).toHaveBeenCalledWith('/api/projects/p1/members', { email: 'user@test.com', role: 'viewer' });
  });
});

describe('removeMember', () => {
  it('calls DELETE /api/projects/:project_id/members/:member_id', async () => {
    api.delete.mockResolvedValue({ data: { message: 'member removed' } });

    const result = await removeMember('p1', 'm1');

    expect(api.delete).toHaveBeenCalledWith('/api/projects/p1/members/m1');
    expect(result.message).toBe('member removed');
  });
});

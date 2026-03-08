/**
 * Route integration tests — verify that every frontend API call
 * matches a real backend endpoint (method + path + params).
 *
 * These are contract tests: they don't hit the server but validate
 * that our api.ts functions call the correct paths with the correct
 * shapes, matching the Go backend routes registered in routes.go.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';

vi.mock('axios', () => {
  const mock: Record<string, unknown> = {
    create: vi.fn(() => mock),
    get: vi.fn(() => Promise.resolve({ data: {} })),
    post: vi.fn(() => Promise.resolve({ data: {} })),
    delete: vi.fn(() => Promise.resolve({ data: {} })),
    interceptors: {
      request: { use: vi.fn() },
      response: { use: vi.fn() },
    },
    defaults: { headers: { common: {} } },
  };
  return { default: mock };
});

import * as api from '@/lib/api';

const mock = axios as unknown as {
  get: ReturnType<typeof vi.fn>;
  post: ReturnType<typeof vi.fn>;
  delete: ReturnType<typeof vi.fn>;
};

beforeEach(() => vi.clearAllMocks());

/**
 * Backend route map (from routes.go RegisterMultiTenantRoutes):
 *
 * POST   /auth/login
 * POST   /auth/register
 * POST   /auth/refresh
 * GET    /api/projects
 * GET    /api/projects/:id
 * POST   /api/projects
 * GET    /api/assets?project_id=X
 * POST   /api/assets                (multipart)
 * DELETE /api/assets/:id
 * GET    /api/folders?project_id=X
 * GET    /api/api-keys
 * POST   /api/api-keys
 * DELETE /api/api-keys/:id
 * GET    /api/projects/:project_id/members
 * POST   /api/projects/:project_id/members
 * DELETE /api/projects/:project_id/members/:member_id
 * GET    /api/clients/me
 */

describe('Auth routes', () => {
  it('login → POST /auth/login', async () => {
    mock.post.mockResolvedValue({ data: { client: {}, access_token: '', refresh_token: '' } });
    await api.login('a@b.com', 'pass');
    expect(mock.post).toHaveBeenCalledWith('/auth/login', { email: 'a@b.com', password: 'pass' });
  });

  it('register → POST /auth/register', async () => {
    mock.post.mockResolvedValue({ data: { client: {}, access_token: '', refresh_token: '' } });
    await api.register('Name', 'a@b.com', 'pass');
    expect(mock.post).toHaveBeenCalledWith('/auth/register', { name: 'Name', email: 'a@b.com', password: 'pass' });
  });

  it('refreshToken → POST /auth/refresh', async () => {
    mock.post.mockResolvedValue({ data: { access_token: '' } });
    await api.refreshToken('rt-123');
    expect(mock.post).toHaveBeenCalledWith('/auth/refresh', { refresh_token: 'rt-123' });
  });
});

describe('Project routes', () => {
  it('getProjects → GET /api/projects', async () => {
    mock.get.mockResolvedValue({ data: [] });
    await api.getProjects();
    expect(mock.get).toHaveBeenCalledWith('/api/projects');
  });

  it('getProject → GET /api/projects/:id', async () => {
    mock.get.mockResolvedValue({ data: {} });
    await api.getProject('proj-abc');
    expect(mock.get).toHaveBeenCalledWith('/api/projects/proj-abc');
  });

  it('createProject → POST /api/projects', async () => {
    mock.post.mockResolvedValue({ data: {} });
    await api.createProject('My Project', 'desc');
    expect(mock.post).toHaveBeenCalledWith('/api/projects', { name: 'My Project', description: 'desc' });
  });
});

describe('Asset routes', () => {
  it('getAssets → GET /api/assets?project_id=X', async () => {
    mock.get.mockResolvedValue({ data: [] });
    await api.getAssets('p1');
    expect(mock.get).toHaveBeenCalledWith('/api/assets', { params: { project_id: 'p1' } });
  });

  it('getAssets with folder → GET /api/assets?project_id=X&folder_path=Y', async () => {
    mock.get.mockResolvedValue({ data: [] });
    await api.getAssets('p1', '/images');
    expect(mock.get).toHaveBeenCalledWith('/api/assets', {
      params: { project_id: 'p1', folder_path: '/images' },
    });
  });

  it('getAsset → GET /api/assets/:id', async () => {
    mock.get.mockResolvedValue({ data: { asset: {}, presigned_url: '' } });
    await api.getAsset('a1');
    expect(mock.get).toHaveBeenCalledWith('/api/assets/a1');
  });

  it('deleteAsset → DELETE /api/assets/:id', async () => {
    mock.delete.mockResolvedValue({ data: { message: 'asset deleted' } });
    await api.deleteAsset('a1');
    expect(mock.delete).toHaveBeenCalledWith('/api/assets/a1');
  });

  it('getFolders → GET /api/folders?project_id=X', async () => {
    mock.get.mockResolvedValue({ data: { folders: [] } });
    await api.getFolders('p1');
    expect(mock.get).toHaveBeenCalledWith('/api/folders', { params: { project_id: 'p1' } });
  });

  it('uploadAsset → POST /api/assets (multipart)', async () => {
    mock.post.mockResolvedValue({ data: { asset: {}, presigned_url: '' } });
    const file = new File(['test'], 'test.txt', { type: 'text/plain' });
    await api.uploadAsset('p1', file, '/docs');

    expect(mock.post).toHaveBeenCalledTimes(1);
    const [path, formData, config] = mock.post.mock.calls[0];
    expect(path).toBe('/api/assets');
    expect(formData).toBeInstanceOf(FormData);
    expect(formData.get('project_id')).toBe('p1');
    expect(formData.get('folder_path')).toBe('/docs');
    expect(formData.get('file')).toBeInstanceOf(File);
    expect(config.headers['Content-Type']).toBe('multipart/form-data');
  });
});

describe('API Key routes', () => {
  it('getAPIKeys → GET /api/api-keys', async () => {
    mock.get.mockResolvedValue({ data: [] });
    await api.getAPIKeys();
    expect(mock.get).toHaveBeenCalledWith('/api/api-keys');
  });

  it('createAPIKey → POST /api/api-keys', async () => {
    mock.post.mockResolvedValue({ data: { api_key: '', details: {} } });
    await api.createAPIKey('p1', 'Prod Key', ['read', 'write'], 30);
    expect(mock.post).toHaveBeenCalledWith('/api/api-keys', {
      project_id: 'p1',
      name: 'Prod Key',
      permissions: ['read', 'write'],
      expires_in_days: 30,
    });
  });

  it('revokeAPIKey → DELETE /api/api-keys/:id', async () => {
    mock.delete.mockResolvedValue({ data: { message: 'API key revoked' } });
    await api.revokeAPIKey('k1');
    expect(mock.delete).toHaveBeenCalledWith('/api/api-keys/k1');
  });
});

describe('Member routes', () => {
  it('getMembers → GET /api/projects/:project_id/members', async () => {
    mock.get.mockResolvedValue({ data: [] });
    await api.getMembers('p1');
    expect(mock.get).toHaveBeenCalledWith('/api/projects/p1/members');
  });

  it('inviteMember → POST /api/projects/:project_id/members', async () => {
    mock.post.mockResolvedValue({ data: {} });
    await api.inviteMember('p1', 'user@example.com', 'editor');
    expect(mock.post).toHaveBeenCalledWith('/api/projects/p1/members', {
      email: 'user@example.com',
      role: 'editor',
    });
  });

  it('removeMember → DELETE /api/projects/:project_id/members/:member_id', async () => {
    mock.delete.mockResolvedValue({ data: { message: 'member removed' } });
    await api.removeMember('p1', 'm1');
    expect(mock.delete).toHaveBeenCalledWith('/api/projects/p1/members/m1');
  });
});

describe('Client routes', () => {
  it('getMyClient → GET /api/clients/me', async () => {
    mock.get.mockResolvedValue({ data: {} });
    await api.getMyClient();
    expect(mock.get).toHaveBeenCalledWith('/api/clients/me');
  });
});

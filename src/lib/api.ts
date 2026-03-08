import axios from 'axios';

const API_BASE = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE,
});

// Attach token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Redirect to login on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── Auth ──

export async function login(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  // Backend returns: { client, access_token, refresh_token }
  return res.data as {
    client: BackendClient;
    access_token: string;
    refresh_token: string;
  };
}

export async function register(name: string, email: string, password: string) {
  const res = await api.post('/auth/register', { name, email, password });
  return res.data as {
    client: BackendClient;
    access_token: string;
    refresh_token: string;
  };
}

export async function refreshToken(refresh_token: string) {
  const res = await api.post('/auth/refresh', { refresh_token });
  return res.data as { access_token: string };
}

// ── Projects ──

export async function getProjects() {
  const res = await api.get('/api/projects');
  // Backend returns: Project[]
  return res.data as BackendProject[];
}

export async function getProject(projectId: string) {
  const res = await api.get(`/api/projects/${projectId}`);
  // Backend returns: Project directly (not wrapped)
  return res.data as BackendProject;
}

export async function createProject(name: string, description?: string) {
  const res = await api.post('/api/projects', { name, description });
  return res.data as BackendProject;
}

// ── Assets (files) ──

export async function getAssets(projectId: string, folderPath?: string) {
  const res = await api.get('/api/assets', {
    params: {
      project_id: projectId,
      ...(folderPath ? { folder_path: folderPath } : {}),
    },
  });
  // Backend returns: Asset[] (with presigned_url populated)
  return res.data as BackendAsset[];
}

export async function getAsset(assetId: string) {
  const res = await api.get(`/api/assets/${assetId}`);
  return res.data as { asset: BackendAsset; presigned_url: string };
}

export async function uploadAsset(
  projectId: string,
  file: File,
  folderPath?: string,
  onProgress?: (percent: number) => void,
) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('project_id', projectId);
  if (folderPath) {
    formData.append('folder_path', folderPath);
  }

  const res = await api.post('/api/assets', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onProgress && e.total) {
        onProgress(Math.round((e.loaded * 100) / e.total));
      }
    },
  });
  return res.data as { asset: BackendAsset; presigned_url: string };
}

export async function deleteAsset(assetId: string) {
  const res = await api.delete(`/api/assets/${assetId}`);
  return res.data as { message: string };
}

export async function getFolders(projectId: string) {
  const res = await api.get('/api/folders', {
    params: { project_id: projectId },
  });
  return res.data as { folders: string[] };
}

// ── API Keys ──

export async function getAPIKeys() {
  const res = await api.get('/api/api-keys');
  return res.data as BackendAPIKey[];
}

export async function createAPIKey(
  projectId: string,
  name: string,
  permissions?: string[],
  expiresInDays?: number,
) {
  const res = await api.post('/api/api-keys', {
    project_id: projectId,
    name,
    permissions,
    expires_in_days: expiresInDays,
  });
  return res.data as { api_key: string; details: BackendAPIKey };
}

export async function revokeAPIKey(keyId: string) {
  const res = await api.delete(`/api/api-keys/${keyId}`);
  return res.data as { message: string };
}

// ── Members ──

export async function getMembers(projectId: string) {
  const res = await api.get(`/api/projects/${projectId}/members`);
  return res.data as BackendMember[];
}

export async function inviteMember(projectId: string, email: string, role?: string) {
  const res = await api.post(`/api/projects/${projectId}/members`, {
    email,
    role: role || 'viewer',
  });
  return res.data as BackendMember;
}

export async function removeMember(projectId: string, memberId: string) {
  const res = await api.delete(`/api/projects/${projectId}/members/${memberId}`);
  return res.data as { message: string };
}

// ── Client ──

export async function getMyClient() {
  const res = await api.get('/api/clients/me');
  return res.data as BackendClient;
}

// ── Backend response types (match Go models) ──

export interface BackendClient {
  id: string;
  name: string;
  email: string;
  status: string;
  paused_at?: string;
  scheduled_deletion_at?: string;
  created_at: string;
  updated_at: string;
}

export interface BackendProject {
  id: string;
  client_id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface BackendAsset {
  id: string;
  client_id: string;
  project_id: string;
  folder_path: string;
  filename: string;
  original_filename: string;
  file_size: number;
  mime_type?: string;
  s3_key: string;
  presigned_url?: string;
  version: number;
  is_latest: boolean;
  parent_asset_id?: string;
  created_at: string;
  updated_at: string;
}

export interface BackendAPIKey {
  id: string;
  client_id: string;
  project_id?: string;
  key_prefix: string;
  name: string;
  permissions: string[];
  is_active: boolean;
  last_used_at?: string;
  created_at: string;
  expires_at?: string;
}

export interface BackendMember {
  id: string;
  project_id: string;
  client_id: string;
  role: string;
  invited_by?: string;
  created_at: string;
}

export default api;

// Core Types
export type Role = 'admin' | 'editor' | 'viewer';

export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
}

export interface Tag {
    id: string;
    name: string;
    color: string;
}

export interface Client {
    id: string;
    name: string;
    storageQuota: number;
    storageUsed: number;
}

export interface Project {
    id: string;
    name: string;
    clientId: string;
    storageQuota: number;
    storageUsed: number;
    fileCount: number;
    createdAt: string;
}

export interface ProjectMember {
    user: User;
    role: Role;
    joinedAt: string;
}

// File Management Types
export interface FileItem {
    id: string;
    name: string;
    size: number;
    mimeType: string;
    folderPath: string;
    metadata: Record<string, unknown>;
    uploadedBy: string;
    createdAt: string;
    updatedAt: string;
    staticUrl?: string;
    presignedUrl?: string;
    tags?: string[];
}

export interface Folder {
    id: string;
    name: string;
    path: string;
    itemCount: number;
    createdAt: string;
}

export interface FileFilters {
    folder?: string;
    type?: string;
    tags?: string[];
    dateFrom?: string;
    dateTo?: string;
    sizeMin?: number;
    sizeMax?: number;
}

// Upload Types
export interface UploadQueueItem {
    id: string;
    file: File;
    folder: string;
    isPublic: boolean;
    status: 'pending' | 'uploading' | 'success' | 'error';
    progress: number;
    error?: string;
}

// API Key Types
export interface APIKey {
    id: string;
    name: string;
    keyPrefix: string;
    fullKey?: string; // Only shown once on creation
    permissions: ('read' | 'write' | 'delete')[];
    enabled: boolean;
    expiresAt?: string;
    lastUsedAt?: string;
    createdAt: string;
}

// Analytics Types
export interface ProjectStats {
    storageUsed: number;
    storageQuota: number;
    fileCount: number;
    apiCalls: number;
    bandwidth: number;
}

export interface ChartDataPoint {
    date: string;
    value: number;
}

export interface FileTypeDistribution {
    label: string;
    value: number;
    color: string;
}

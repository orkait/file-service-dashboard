// Core Types
export type Role = 'owner' | 'editor' | 'viewer';

export interface User {
    id: string;
    email: string;
    name: string;
    status: string;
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
    email: string;
    status: string;
}

export interface Project {
    id: string;
    name: string;
    clientId: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProjectMember {
    id: string;
    projectId: string;
    clientId: string;
    role: Role;
    invitedBy?: string;
    createdAt: string;
    // Enriched client info (populated on frontend after fetch)
    clientName?: string;
    clientEmail?: string;
}

// File Management Types — maps to backend Asset model
export interface FileItem {
    id: string;
    name: string;
    originalName: string;
    size: number;
    mimeType: string;
    folderPath: string;
    s3Key: string;
    presignedUrl?: string;
    version: number;
    isLatest: boolean;
    parentAssetId?: string;
    createdAt: string;
    updatedAt: string;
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

// API Key Types — maps to backend APIKey model
export interface APIKey {
    id: string;
    name: string;
    keyPrefix: string;
    fullKey?: string; // Only shown once on creation
    projectId?: string;
    permissions: string[];
    isActive: boolean;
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

import type { Project, FileItem, Folder, ProjectMember, APIKey, AnalyticsStats, ChartDataPoint, User } from '@/types';

// Mock users
export const mockUsers: User[] = [
    {
        id: 'user_001',
        email: 'admin@example.com',
        name: 'Admin User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    },
    {
        id: 'user_002',
        email: 'editor@example.com',
        name: 'Editor User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Editor',
    },
    {
        id: 'user_003',
        email: 'viewer@example.com',
        name: 'Viewer User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Viewer',
    },
    {
        id: 'user_004',
        email: 'john@example.com',
        name: 'John Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    },
    {
        id: 'user_005',
        email: 'jane@example.com',
        name: 'Jane Smith',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
    },
];

// Mock project
export const mockProject: Project = {
    id: 'proj_001',
    name: 'Marketing Assets',
    clientId: 'client_anandpal',
    storageUsed: 4563402752, // ~4.25 GB
    storageQuota: 10737418240, // 10 GB
    fileCount: 127,
    createdAt: '2024-01-15T10:30:00Z',
};

// Mock folders
export const mockFolders: Folder[] = [
    { path: '/campaigns', name: 'Campaigns', itemCount: 24 },
    { path: '/campaigns/2024', name: '2024', itemCount: 18 },
    { path: '/campaigns/2023', name: '2023', itemCount: 6 },
    { path: '/brand-assets', name: 'Brand Assets', itemCount: 15 },
    { path: '/brand-assets/logos', name: 'Logos', itemCount: 8 },
    { path: '/brand-assets/colors', name: 'Colors', itemCount: 7 },
    { path: '/social-media', name: 'Social Media', itemCount: 32 },
    { path: '/social-media/instagram', name: 'Instagram', itemCount: 20 },
    { path: '/social-media/facebook', name: 'Facebook', itemCount: 12 },
    { path: '/documents', name: 'Documents', itemCount: 11 },
];

// Mock files
export const mockFiles: FileItem[] = [
    {
        id: 'file_001',
        name: 'summer-campaign-hero.jpg',
        size: 2456789,
        mimeType: 'image/jpeg',
        folderPath: '/campaigns/2024',
        thumbnailUrl: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400',
        metadata: {
            tags: ['campaign', 'summer', 'hero'],
            description: 'Hero image for summer campaign',
        },
        uploadedBy: 'user_001',
        createdAt: '2024-02-01T14:30:00Z',
        updatedAt: '2024-02-01T14:30:00Z',
    },
    {
        id: 'file_002',
        name: 'logo-primary.svg',
        size: 45678,
        mimeType: 'image/svg+xml',
        folderPath: '/brand-assets/logos',
        metadata: {
            tags: ['logo', 'brand', 'primary'],
            description: 'Primary brand logo',
        },
        uploadedBy: 'user_002',
        createdAt: '2024-01-20T10:15:00Z',
        updatedAt: '2024-01-20T10:15:00Z',
    },
    {
        id: 'file_003',
        name: 'product-showcase.mp4',
        size: 15678901,
        mimeType: 'video/mp4',
        folderPath: '/campaigns/2024',
        thumbnailUrl: 'https://images.unsplash.com/photo-1682687221038-404cb8830901?w=400',
        metadata: {
            tags: ['video', 'product', 'showcase'],
            description: 'Product showcase video',
        },
        uploadedBy: 'user_001',
        createdAt: '2024-02-03T16:45:00Z',
        updatedAt: '2024-02-03T16:45:00Z',
    },
    {
        id: 'file_004',
        name: 'brand-guidelines.pdf',
        size: 3456789,
        mimeType: 'application/pdf',
        folderPath: '/documents',
        metadata: {
            tags: ['brand', 'guidelines', 'documentation'],
            description: 'Complete brand guidelines document',
        },
        uploadedBy: 'user_002',
        createdAt: '2024-01-18T09:00:00Z',
        updatedAt: '2024-01-25T11:30:00Z',
    },
    {
        id: 'file_005',
        name: 'instagram-post-01.png',
        size: 567890,
        mimeType: 'image/png',
        folderPath: '/social-media/instagram',
        thumbnailUrl: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=400',
        metadata: {
            tags: ['social', 'instagram', 'post'],
            description: 'Instagram post design',
        },
        uploadedBy: 'user_003',
        createdAt: '2024-02-04T08:20:00Z',
        updatedAt: '2024-02-04T08:20:00Z',
    },
];

// Generate more mock files
for (let i = 6; i <= 50; i++) {
    const folders = ['/campaigns/2024', '/campaigns/2023', '/social-media/instagram', '/social-media/facebook', '/brand-assets/logos', '/documents'];
    const types = [
        { mime: 'image/jpeg', ext: 'jpg', size: [500000, 3000000] },
        { mime: 'image/png', ext: 'png', size: [300000, 2000000] },
        { mime: 'application/pdf', ext: 'pdf', size: [1000000, 5000000] },
        { mime: 'video/mp4', ext: 'mp4', size: [10000000, 50000000] },
    ];

    const type = types[Math.floor(Math.random() * types.length)];
    const folder = folders[Math.floor(Math.random() * folders.length)];
    const user = mockUsers[Math.floor(Math.random() * mockUsers.length)];

    mockFiles.push({
        id: `file_${String(i).padStart(3, '0')}`,
        name: `file-${i}.${type.ext}`,
        size: Math.floor(Math.random() * (type.size[1] - type.size[0]) + type.size[0]),
        mimeType: type.mime,
        folderPath: folder,
        thumbnailUrl: type.mime.startsWith('image') ? `https://images.unsplash.com/photo-${1682687220000 + i}?w=400` : undefined,
        metadata: {
            tags: ['sample', 'mock'],
            description: `Sample file ${i}`,
        },
        uploadedBy: user.id,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    });
}

// Mock project members
export const mockMembers: ProjectMember[] = [
    {
        user: mockUsers[0],
        role: 'admin',
        joinedAt: '2024-01-15T10:30:00Z',
    },
    {
        user: mockUsers[1],
        role: 'editor',
        joinedAt: '2024-01-16T14:20:00Z',
    },
    {
        user: mockUsers[2],
        role: 'viewer',
        joinedAt: '2024-01-18T09:45:00Z',
    },
    {
        user: mockUsers[3],
        role: 'editor',
        joinedAt: '2024-01-20T11:00:00Z',
    },
    {
        user: mockUsers[4],
        role: 'viewer',
        joinedAt: '2024-01-22T15:30:00Z',
    },
];

// Mock API keys
export const mockAPIKeys: APIKey[] = [
    {
        id: 'key_001',
        name: 'Production API',
        keyPrefix: 'proj_abc123d',
        enabled: true,
        lastUsedAt: '2024-02-04T10:30:00Z',
        createdAt: '2024-01-15T10:30:00Z',
        expiresAt: null,
    },
    {
        id: 'key_002',
        name: 'Development API',
        keyPrefix: 'proj_xyz789e',
        enabled: true,
        lastUsedAt: '2024-02-03T15:45:00Z',
        createdAt: '2024-01-20T14:20:00Z',
        expiresAt: null,
    },
    {
        id: 'key_003',
        name: 'Testing API (Disabled)',
        keyPrefix: 'proj_test456',
        enabled: false,
        lastUsedAt: '2024-01-25T09:15:00Z',
        createdAt: '2024-01-18T11:00:00Z',
        expiresAt: '2024-03-01T00:00:00Z',
    },
];

// Mock analytics stats
export const mockAnalyticsStats: AnalyticsStats = {
    storageUsed: mockProject.storageUsed,
    storageQuota: mockProject.storageQuota,
    fileCount: mockProject.fileCount,
    apiCalls: 45678,
    bandwidth: 123456789, // ~117 MB
};

// Mock chart data
export const mockStorageOverTime: ChartDataPoint[] = [
    { date: '2024-01-15', value: 1073741824 }, // 1 GB
    { date: '2024-01-22', value: 1610612736 }, // 1.5 GB
    { date: '2024-01-29', value: 2147483648 }, // 2 GB
    { date: '2024-02-05', value: 2684354560 }, // 2.5 GB
    { date: '2024-02-12', value: 3221225472 }, // 3 GB
    { date: '2024-02-19', value: 3758096384 }, // 3.5 GB
    { date: '2024-02-26', value: 4294967296 }, // 4 GB
    { date: '2024-03-04', value: 4563402752 }, // 4.25 GB
];

export const mockFileTypeDistribution: ChartDataPoint[] = [
    { date: 'Images', value: 45, label: 'Images (45)' },
    { date: 'Videos', value: 12, label: 'Videos (12)' },
    { date: 'Documents', value: 28, label: 'Documents (28)' },
    { date: 'Other', value: 15, label: 'Other (15)' },
];

export const mockActivityData: ChartDataPoint[] = [
    { date: '2024-01-29', value: 234 },
    { date: '2024-01-30', value: 456 },
    { date: '2024-01-31', value: 389 },
    { date: '2024-02-01', value: 567 },
    { date: '2024-02-02', value: 423 },
    { date: '2024-02-03', value: 678 },
    { date: '2024-02-04', value: 512 },
];

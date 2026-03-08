// RBAC permission utilities
import type { Role } from '@/types';

export const ROLE_HIERARCHY: Record<Role, number> = {
    owner: 4,
    editor: 2,
    viewer: 1,
};

export function hasPermission(userRole: Role, requiredRole: Role | Role[]): boolean {
    const userLevel = ROLE_HIERARCHY[userRole] ?? 0;

    if (Array.isArray(requiredRole)) {
        return requiredRole.some(role => (ROLE_HIERARCHY[role] ?? 0) <= userLevel);
    }

    return (ROLE_HIERARCHY[requiredRole] ?? 0) <= userLevel;
}

export const PERMISSIONS = {
    // File operations
    FILE_UPLOAD: ['owner', 'editor'] as Role[],
    FILE_EDIT: ['owner', 'editor'] as Role[],
    FILE_DELETE: ['owner', 'editor'] as Role[],
    FILE_VIEW: ['owner', 'editor', 'viewer'] as Role[],
    FILE_DOWNLOAD: ['owner', 'editor', 'viewer'] as Role[],

    // Folder operations
    FOLDER_CREATE: ['owner', 'editor'] as Role[],
    FOLDER_DELETE: ['owner', 'editor'] as Role[],

    // User management
    USER_INVITE: ['owner'] as Role[],
    USER_REMOVE: ['owner'] as Role[],
    USER_CHANGE_ROLE: ['owner'] as Role[],
    USER_MANAGE: ['owner'] as Role[],

    // API keys
    API_KEY_CREATE: ['owner', 'editor'] as Role[],
    API_KEY_DELETE: ['owner', 'editor'] as Role[],
    API_KEY_VIEW: ['owner', 'editor', 'viewer'] as Role[],
    API_KEY_MANAGE: ['owner', 'editor'] as Role[],

    // Analytics
    ANALYTICS_VIEW: ['owner', 'editor', 'viewer'] as Role[],

    // Project settings
    PROJECT_SETTINGS: ['owner'] as Role[],
};

export function canPerformAction(userRole: Role, action: keyof typeof PERMISSIONS): boolean {
    const allowedRoles = PERMISSIONS[action];
    return hasPermission(userRole, allowedRoles);
}

export function getPermissionTooltip(action: keyof typeof PERMISSIONS): string {
    const allowedRoles = PERMISSIONS[action];
    const roleNames = allowedRoles.map(r => r.charAt(0).toUpperCase() + r.slice(1)).join(' or ');
    return `${roleNames} access required`;
}

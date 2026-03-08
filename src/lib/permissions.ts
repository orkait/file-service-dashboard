// RBAC permission utilities
import type { Role } from '@/types';

export const ROLE_HIERARCHY: Record<Role, number> = {
    admin: 3,
    editor: 2,
    viewer: 1,
};

export function hasPermission(userRole: Role, requiredRole: Role | Role[]): boolean {
    const userLevel = ROLE_HIERARCHY[userRole];

    if (Array.isArray(requiredRole)) {
        return requiredRole.some(role => ROLE_HIERARCHY[role] <= userLevel);
    }

    return ROLE_HIERARCHY[requiredRole] <= userLevel;
}

export const PERMISSIONS = {
    // File operations
    FILE_UPLOAD: ['admin', 'editor'] as Role[],
    FILE_EDIT: ['admin', 'editor'] as Role[],
    FILE_DELETE: ['admin', 'editor'] as Role[],
    FILE_VIEW: ['admin', 'editor', 'viewer'] as Role[],
    FILE_DOWNLOAD: ['admin', 'editor', 'viewer'] as Role[],

    // Folder operations
    FOLDER_CREATE: ['admin', 'editor'] as Role[],
    FOLDER_DELETE: ['admin', 'editor'] as Role[],

    // User management
    USER_INVITE: ['admin'] as Role[],
    USER_REMOVE: ['admin'] as Role[],
    USER_CHANGE_ROLE: ['admin'] as Role[],
    USER_MANAGE: ['admin'] as Role[],

    // API keys
    API_KEY_CREATE: ['admin', 'editor'] as Role[],
    API_KEY_DELETE: ['admin', 'editor'] as Role[],
    API_KEY_VIEW: ['admin', 'editor', 'viewer'] as Role[],
    API_KEY_MANAGE: ['admin', 'editor'] as Role[],

    // Analytics
    ANALYTICS_VIEW: ['admin', 'editor', 'viewer'] as Role[],

    // Project settings
    PROJECT_SETTINGS: ['admin'] as Role[],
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

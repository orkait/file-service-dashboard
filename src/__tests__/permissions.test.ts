import { describe, it, expect } from 'vitest';
import { hasPermission, canPerformAction, ROLE_HIERARCHY, PERMISSIONS } from '@/lib/permissions';

describe('ROLE_HIERARCHY', () => {
  it('owner > editor > viewer', () => {
    expect(ROLE_HIERARCHY.owner).toBeGreaterThan(ROLE_HIERARCHY.editor);
    expect(ROLE_HIERARCHY.editor).toBeGreaterThan(ROLE_HIERARCHY.viewer);
  });
});

describe('hasPermission', () => {
  it('owner has permission for all roles', () => {
    expect(hasPermission('owner', 'owner')).toBe(true);
    expect(hasPermission('owner', 'editor')).toBe(true);
    expect(hasPermission('owner', 'viewer')).toBe(true);
  });

  it('editor cannot access owner-level', () => {
    expect(hasPermission('editor', 'owner')).toBe(false);
  });

  it('editor can access editor and viewer level', () => {
    expect(hasPermission('editor', 'editor')).toBe(true);
    expect(hasPermission('editor', 'viewer')).toBe(true);
  });

  it('viewer can only access viewer level', () => {
    expect(hasPermission('viewer', 'viewer')).toBe(true);
    expect(hasPermission('viewer', 'editor')).toBe(false);
    expect(hasPermission('viewer', 'owner')).toBe(false);
  });

  it('handles array of roles', () => {
    expect(hasPermission('editor', ['owner', 'editor'])).toBe(true);
    expect(hasPermission('viewer', ['owner', 'editor'])).toBe(false);
  });
});

describe('canPerformAction', () => {
  it('owner can do everything', () => {
    const allActions = Object.keys(PERMISSIONS) as (keyof typeof PERMISSIONS)[];
    for (const action of allActions) {
      expect(canPerformAction('owner', action)).toBe(true);
    }
  });

  it('viewer can view files and analytics', () => {
    expect(canPerformAction('viewer', 'FILE_VIEW')).toBe(true);
    expect(canPerformAction('viewer', 'FILE_DOWNLOAD')).toBe(true);
    expect(canPerformAction('viewer', 'ANALYTICS_VIEW')).toBe(true);
  });

  it('viewer cannot upload/delete/manage', () => {
    expect(canPerformAction('viewer', 'FILE_UPLOAD')).toBe(false);
    expect(canPerformAction('viewer', 'FILE_DELETE')).toBe(false);
    expect(canPerformAction('viewer', 'USER_INVITE')).toBe(false);
    expect(canPerformAction('viewer', 'PROJECT_SETTINGS')).toBe(false);
  });

  it('editor can upload and manage files', () => {
    expect(canPerformAction('editor', 'FILE_UPLOAD')).toBe(true);
    expect(canPerformAction('editor', 'FILE_DELETE')).toBe(true);
    expect(canPerformAction('editor', 'API_KEY_CREATE')).toBe(true);
  });

  it('editor cannot manage users', () => {
    expect(canPerformAction('editor', 'USER_INVITE')).toBe(false);
    expect(canPerformAction('editor', 'USER_REMOVE')).toBe(false);
    expect(canPerformAction('editor', 'PROJECT_SETTINGS')).toBe(false);
  });
});

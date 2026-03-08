import { describe, it, expect, beforeEach } from 'vitest';
import { act } from 'react';
import useAuthStore from '@/stores/authStore';
import useProjectStore from '@/stores/projectStore';
import useLibraryStore from '@/stores/libraryStore';

// ── Auth Store ──

describe('authStore', () => {
  beforeEach(() => {
    act(() => {
      useAuthStore.setState({ user: null, currentRole: 'viewer' });
    });
  });

  it('starts with no user and viewer role', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.currentRole).toBe('viewer');
  });

  it('sets user', () => {
    act(() => {
      useAuthStore.getState().setUser({
        id: 'c1',
        email: 'test@test.com',
        name: 'Test User',
        status: 'active',
      });
    });

    const state = useAuthStore.getState();
    expect(state.user).not.toBeNull();
    expect(state.user!.email).toBe('test@test.com');
  });

  it('sets role', () => {
    act(() => {
      useAuthStore.getState().setRole('owner');
    });

    expect(useAuthStore.getState().currentRole).toBe('owner');
  });

  it('logout clears user and resets role', () => {
    act(() => {
      useAuthStore.getState().setUser({ id: 'c1', email: 'a@b.com', name: 'A', status: 'active' });
      useAuthStore.getState().setRole('owner');
    });

    act(() => {
      useAuthStore.getState().logout();
    });

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.currentRole).toBe('viewer');
  });
});

// ── Project Store ──

describe('projectStore', () => {
  beforeEach(() => {
    act(() => {
      useProjectStore.setState({ project: null, projects: [], members: [] });
    });
  });

  it('starts empty', () => {
    const state = useProjectStore.getState();
    expect(state.project).toBeNull();
    expect(state.projects).toHaveLength(0);
    expect(state.members).toHaveLength(0);
  });

  it('sets project', () => {
    act(() => {
      useProjectStore.getState().setProject({
        id: 'p1', name: 'Test', clientId: 'c1', createdAt: '', updatedAt: '',
      });
    });

    expect(useProjectStore.getState().project!.name).toBe('Test');
  });

  it('manages members', () => {
    const member = {
      id: 'm1', projectId: 'p1', clientId: 'c1', role: 'editor' as const, createdAt: '',
    };

    act(() => {
      useProjectStore.getState().addMember(member);
    });
    expect(useProjectStore.getState().members).toHaveLength(1);

    act(() => {
      useProjectStore.getState().updateMemberRole('m1', 'viewer');
    });
    expect(useProjectStore.getState().members[0].role).toBe('viewer');

    act(() => {
      useProjectStore.getState().removeMember('m1');
    });
    expect(useProjectStore.getState().members).toHaveLength(0);
  });
});

// ── Library Store ──

describe('libraryStore', () => {
  beforeEach(() => {
    act(() => {
      useLibraryStore.setState({
        files: [],
        folders: [],
        selectedFiles: [],
        viewMode: 'grid',
        searchQuery: '',
        filters: {},
        currentFolder: null,
        selectedTags: [],
        folderCounts: { all: 0, documents: 0, images: 0, videos: 0 },
        filterDialogOpen: false,
      });
    });
  });

  it('sets files', () => {
    const files = [
      {
        id: 'a1', name: 'test.pdf', originalName: 'test.pdf', size: 1024,
        mimeType: 'application/pdf', folderPath: '/', s3Key: 'k',
        version: 1, isLatest: true, createdAt: '', updatedAt: '',
      },
    ];

    act(() => {
      useLibraryStore.getState().setFiles(files);
    });

    expect(useLibraryStore.getState().files).toHaveLength(1);
    expect(useLibraryStore.getState().files[0].name).toBe('test.pdf');
  });

  it('toggles file selection', () => {
    act(() => {
      useLibraryStore.getState().setFiles([
        { id: 'a1', name: 'f1', originalName: 'f1', size: 0, mimeType: '', folderPath: '/', s3Key: '', version: 1, isLatest: true, createdAt: '', updatedAt: '' },
        { id: 'a2', name: 'f2', originalName: 'f2', size: 0, mimeType: '', folderPath: '/', s3Key: '', version: 1, isLatest: true, createdAt: '', updatedAt: '' },
      ]);
    });

    act(() => {
      useLibraryStore.getState().toggleSelect('a1');
    });
    expect(useLibraryStore.getState().selectedFiles).toEqual(['a1']);

    act(() => {
      useLibraryStore.getState().toggleSelect('a1');
    });
    expect(useLibraryStore.getState().selectedFiles).toEqual([]);
  });

  it('select all and clear', () => {
    act(() => {
      useLibraryStore.getState().setFiles([
        { id: 'a1', name: 'f1', originalName: 'f1', size: 0, mimeType: '', folderPath: '/', s3Key: '', version: 1, isLatest: true, createdAt: '', updatedAt: '' },
        { id: 'a2', name: 'f2', originalName: 'f2', size: 0, mimeType: '', folderPath: '/', s3Key: '', version: 1, isLatest: true, createdAt: '', updatedAt: '' },
      ]);
    });

    act(() => {
      useLibraryStore.getState().selectAll();
    });
    expect(useLibraryStore.getState().selectedFiles).toEqual(['a1', 'a2']);

    act(() => {
      useLibraryStore.getState().clearSelection();
    });
    expect(useLibraryStore.getState().selectedFiles).toEqual([]);
  });

  it('deletes files and clears from selection', () => {
    act(() => {
      useLibraryStore.getState().setFiles([
        { id: 'a1', name: 'f1', originalName: 'f1', size: 0, mimeType: '', folderPath: '/', s3Key: '', version: 1, isLatest: true, createdAt: '', updatedAt: '' },
        { id: 'a2', name: 'f2', originalName: 'f2', size: 0, mimeType: '', folderPath: '/', s3Key: '', version: 1, isLatest: true, createdAt: '', updatedAt: '' },
      ]);
      useLibraryStore.getState().toggleSelect('a1');
    });

    act(() => {
      useLibraryStore.getState().deleteFiles(['a1']);
    });

    expect(useLibraryStore.getState().files).toHaveLength(1);
    expect(useLibraryStore.getState().selectedFiles).toEqual([]);
  });

  it('toggles view mode', () => {
    act(() => {
      useLibraryStore.getState().setViewMode('list');
    });
    expect(useLibraryStore.getState().viewMode).toBe('list');
  });
});

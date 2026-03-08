import { create } from 'zustand';
import type { FileItem, Folder, FileFilters, Tag } from '@/types';

// Mock tags data
const mockTags: Tag[] = [
    { id: '1', name: 'Design', color: 'bg-blue-500' },
    { id: '2', name: 'Marketing', color: 'bg-purple-500' },
    { id: '3', name: 'Legal', color: 'bg-red-500' },
    { id: '4', name: 'Finance', color: 'bg-green-500' },
    { id: '5', name: 'Archive', color: 'bg-gray-500' },
];

interface LibraryStore {
    files: FileItem[];
    folders: Folder[];
    selectedFiles: string[];
    viewMode: 'grid' | 'list';
    searchQuery: string;
    filters: FileFilters;
    currentFolder: string | null;
    tags: Tag[];
    selectedTags: string[];
    folderCounts: Record<string, number>;
    filterDialogOpen: boolean;

    setFiles: (files: FileItem[]) => void;
    setFolders: (folders: Folder[]) => void;
    toggleSelect: (id: string) => void;
    selectAll: () => void;
    clearSelection: () => void;
    setViewMode: (mode: 'grid' | 'list') => void;
    setSearchQuery: (query: string) => void;
    setFilters: (filters: FileFilters) => void;
    setCurrentFolder: (folder: string | null) => void;
    deleteFiles: (ids: string[]) => void;
    setTags: (tags: Tag[]) => void;
    toggleTag: (tag: string) => void;
    setFolderCounts: (counts: Record<string, number>) => void;
    setFilterDialogOpen: (open: boolean) => void;
}

const useLibraryStore = create<LibraryStore>((set) => ({
    files: [],
    folders: [],
    selectedFiles: [],
    viewMode: 'grid',
    searchQuery: '',
    filters: {},
    currentFolder: null,
    tags: mockTags,
    selectedTags: [],
    folderCounts: { all: 0, documents: 0, images: 0, videos: 0 },
    filterDialogOpen: false,

    setFiles: (files) => set({ files }),

    setFolders: (folders) => set({ folders }),

    toggleSelect: (id) => set((state) => ({
        selectedFiles: state.selectedFiles.includes(id)
            ? state.selectedFiles.filter(fid => fid !== id)
            : [...state.selectedFiles, id],
    })),

    selectAll: () => set((state) => ({
        selectedFiles: state.files.map(f => f.id),
    })),

    clearSelection: () => set({ selectedFiles: [] }),

    setViewMode: (mode) => set({ viewMode: mode }),

    setSearchQuery: (query) => set({ searchQuery: query }),

    setFilters: (filters) => set({ filters }),

    setCurrentFolder: (folder) => set({ currentFolder: folder }),

    deleteFiles: (ids) => set((state) => ({
        files: state.files.filter(f => !ids.includes(f.id)),
        selectedFiles: state.selectedFiles.filter(id => !ids.includes(id)),
    })),

    setTags: (tags) => set({ tags }),

    toggleTag: (tag) => set((state) => ({
        selectedTags: state.selectedTags.includes(tag)
            ? state.selectedTags.filter(t => t !== tag)
            : [...state.selectedTags, tag],
    })),

    setFolderCounts: (counts) => set({ folderCounts: counts }),

    setFilterDialogOpen: (open) => set({ filterDialogOpen: open }),
}));

export default useLibraryStore;

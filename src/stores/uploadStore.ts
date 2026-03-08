import { create } from 'zustand';
import axios from 'axios';
import type { UploadQueueItem } from '@/types';

interface UploadStore {
    queue: UploadQueueItem[];
    addToQueue: (file: File, folder: string, isPublic: boolean) => UploadQueueItem;
    removeFromQueue: (id: string) => void;
    updateProgress: (id: string, progress: number) => void;
    updateStatus: (id: string, status: UploadQueueItem['status'], error?: string) => void;
    startUpload: (id: string, projectId: string) => void;
    retryUpload: (id: string, projectId: string) => void;
    clearCompleted: () => void;
}

const useUploadStore = create<UploadStore>((set, get) => ({
    queue: [],

    addToQueue: (file, folder, isPublic) => {
        const newItem: UploadQueueItem = {
            id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
            file,
            folder,
            isPublic,
            progress: 0,
            status: 'pending',
        };

        set((state) => ({
            queue: [...state.queue, newItem],
        }));

        return newItem;
    },

    startUpload: async (id, projectId) => {
        const item = get().queue.find(i => i.id === id);
        if (!item) return;

        set((state) => ({
            queue: state.queue.map(i =>
                i.id === id ? { ...i, status: 'uploading' as const } : i
            ),
        }));

        try {
            const formData = new FormData();
            formData.append('file', item.file);

            const path = `${item.isPublic ? 'public' : 'private'}${item.folder}/${item.file.name}`;

            await axios.post(
                `http://localhost:8080/api/projects/${projectId}/files`,
                formData,
                {
                    params: { path },
                    headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: (progressEvent) => {
                        const progress = progressEvent.total
                            ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
                            : 0;
                        get().updateProgress(id, progress);
                    },
                }
            );

            set((state) => ({
                queue: state.queue.map(i =>
                    i.id === id ? { ...i, status: 'success' as const, progress: 100 } : i
                ),
            }));
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.response?.data?.message : 'Upload failed';
            set((state) => ({
                queue: state.queue.map(i =>
                    i.id === id
                        ? {
                            ...i,
                            status: 'error' as const,
                            error: errorMessage || 'Upload failed',
                        }
                        : i
                ),
            }));
        }
    },

    removeFromQueue: (id) => set((state) => ({
        queue: state.queue.filter(item => item.id !== id),
    })),

    updateProgress: (id, progress) => set((state) => ({
        queue: state.queue.map(item =>
            item.id === id ? { ...item, progress } : item
        ),
    })),

    updateStatus: (id, status, error) => set((state) => ({
        queue: state.queue.map(item =>
            item.id === id ? { ...item, status, error } : item
        ),
    })),

    retryUpload: (id, projectId) => {
        set((state) => ({
            queue: state.queue.map(item =>
                item.id === id ? { ...item, status: 'pending' as const, progress: 0, error: undefined } : item
            ),
        }));

        get().startUpload(id, projectId);
    },

    clearCompleted: () => set((state) => ({
        queue: state.queue.filter(item => item.status !== 'success'),
    })),
}));

export default useUploadStore;

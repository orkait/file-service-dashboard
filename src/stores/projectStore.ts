import { create } from 'zustand';
import type { Project, ProjectMember } from '@/types';

interface ProjectStore {
    project: Project | null;
    projects: Project[];
    members: ProjectMember[];
    setProject: (project: Project) => void;
    setProjects: (projects: Project[]) => void;
    setMembers: (members: ProjectMember[]) => void;
    addMember: (member: ProjectMember) => void;
    removeMember: (userId: string) => void;
    updateMemberRole: (userId: string, role: 'admin' | 'editor' | 'viewer') => void;
}

const useProjectStore = create<ProjectStore>((set) => ({
    project: null,
    projects: [],
    members: [],

    setProject: (project) => set({ project }),

    setProjects: (projects) => set({ projects }),

    setMembers: (members) => set({ members }),

    addMember: (member) => set((state) => ({
        members: [...state.members, member],
    })),

    removeMember: (userId) => set((state) => ({
        members: state.members.filter(m => m.user.id !== userId),
    })),

    updateMemberRole: (userId, role) => set((state) => ({
        members: state.members.map(m =>
            m.user.id === userId ? { ...m, role } : m
        ),
    })),
}));

export default useProjectStore;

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
    removeMember: (memberId: string) => void;
    updateMemberRole: (memberId: string, role: 'owner' | 'editor' | 'viewer') => void;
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

    removeMember: (memberId) => set((state) => ({
        members: state.members.filter(m => m.id !== memberId),
    })),

    updateMemberRole: (memberId, role) => set((state) => ({
        members: state.members.map(m =>
            m.id === memberId ? { ...m, role } : m
        ),
    })),
}));

export default useProjectStore;

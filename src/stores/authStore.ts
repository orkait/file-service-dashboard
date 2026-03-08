import { create } from 'zustand';
import type { User, Role } from '@/types';

interface AuthStore {
    user: User | null;
    currentRole: Role;
    setUser: (user: User) => void;
    setRole: (role: Role) => void;
    logout: () => void;
}

const useAuthStore = create<AuthStore>((set) => ({
    user: {
        id: 'user_001',
        email: 'admin@example.com',
        name: 'Admin User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
    },
    currentRole: 'admin', // Default role for demo

    setUser: (user) => set({ user }),

    setRole: (role) => set({ currentRole: role }),

    logout: () => set({ user: null, currentRole: 'viewer' }),
}));

export default useAuthStore;

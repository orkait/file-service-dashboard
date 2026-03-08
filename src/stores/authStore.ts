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
    user: null,
    currentRole: 'viewer',

    setUser: (user) => set({ user }),

    setRole: (role) => set({ currentRole: role }),

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        set({ user: null, currentRole: 'viewer' });
    },
}));

export default useAuthStore;

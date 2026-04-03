import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { useShallow } from 'zustand/shallow';
import type { AuthUser } from '@/features/auth/types/auth.types';
import { logoutUser } from '@/features/auth/services/auth.service';

// ─── Store Types ─────────────────────────────────────────────────────────────

interface AuthState {
    /** Current user data — null if not logged in */
    user: AuthUser | null;
    /** Auth token from the API */
    token: string | null;
    /** Device token for push notifications / logout */
    deviceToken: string;
    /** Whether auth state has been hydrated from storage */
    _hasHydrated: boolean;
    /** Login modal state */
    showLoginModal: boolean;
    /** Register modal state */
    showRegisterModal: boolean;
}

interface AuthActions {
    /** Set auth data after successful login/register */
    setAuth: (token: string, user: AuthUser) => void;
    /** Clear auth state and call logout API */
    logout: () => Promise<void>;
    /** Update user data (e.g. after profile edit) */
    updateUser: (user: Partial<AuthUser>) => void;
    /** Mark hydration as complete */
    setHasHydrated: (state: boolean) => void;
    /** Open login modal */
    openLoginModal: () => void;
    /** Close login modal */
    closeLoginModal: () => void;
    /** Open register modal */
    openRegisterModal: () => void;
    /** Close register modal */
    closeRegisterModal: () => void;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function generateDeviceToken(): string {
    if (typeof window === 'undefined') return 'ssr-placeholder';
    // Use a stable device token — persist per browser
    const stored = localStorage.getItem('goodweeks_device_token');
    if (stored) return stored;
    const token = `web_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem('goodweeks_device_token', token);
    return token;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useAuthStore = create<AuthState & AuthActions>()(
    persist(
        (set, get) => ({
            // ── State ──
            user: null,
            token: null,
            deviceToken: typeof window !== 'undefined' ? generateDeviceToken() : 'ssr-placeholder',
            _hasHydrated: false,
            showLoginModal: false,
            showRegisterModal: false,

            // ── Actions ──
            setAuth: (token, user) => {
                set({ token, user });
            },

            logout: async () => {
                const { token, deviceToken } = get();

                if (token) {
                    // Fire-and-forget API call — but start it BEFORE clearing local state
                    // so the API client can still read the token from the store.
                    logoutUser({ device_token: deviceToken }).catch((err) => {
                        console.warn('Logout API call failed:', err);
                    });
                }

                // Clear state for instant UI feedback
                set({ token: null, user: null });
            },

            updateUser: (partial) => {
                const current = get().user;
                if (current) {
                    set({ user: { ...current, ...partial } });
                }
            },

            setHasHydrated: (state) => {
                set({ _hasHydrated: state });
            },

            openLoginModal: () => {
                set({ showLoginModal: true });
            },

            closeLoginModal: () => {
                set({ showLoginModal: false });
            },

            openRegisterModal: () => {
                set({ showRegisterModal: true });
            },

            closeRegisterModal: () => {
                set({ showRegisterModal: false });
            },
        }),
        {
            name: 'goodweeks-auth',
            storage: createJSONStorage(() => localStorage),
            // Only persist token and user — not transient state
            partialize: (state) => ({
                token: state.token,
                user: state.user,
            }),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        }
    )
);

// ─── Selector Hooks (convenience) ────────────────────────────────────────────

export const useAuth = () => useAuthStore(useShallow((s) => ({
    user: s.user,
    token: s.token,
    isAuthenticated: !!s.token && !!s.user,
    deviceToken: s.deviceToken,
    _hasHydrated: s._hasHydrated,
})));

export const useAuthActions = () => useAuthStore(useShallow((s) => ({
    setAuth: s.setAuth,
    logout: s.logout,
    updateUser: s.updateUser,
})));

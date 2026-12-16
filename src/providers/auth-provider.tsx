"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Tenant } from "@/features/tenants/types/tenant";
import {
  AUTH_USER_KEY,
  clearSession,
  getAccessToken,
  normalizeAuthUser,
  setSession,
  updateStoredUser,
  type AuthUser,
} from "@/lib/auth-token";

const AUTH_EVENT = "giro-auth-change";

function emitAuthChange() {
  window.dispatchEvent(new Event(AUTH_EVENT));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(AUTH_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(AUTH_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getTokenSnapshot() {
  return getAccessToken();
}

function getUserSnapshot() {
  return localStorage.getItem(AUTH_USER_KEY);
}

function getServerSnapshot() {
  return null;
}

type AuthContextValue = {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  tenantId: string | null;
  login: (params: {
    accessToken: string;
    refreshToken: string;
    user: AuthUser;
  }) => void;
  logout: () => void;
  updateTenantSession: (
    tenant: Pick<Tenant, "id" | "name" | "logoUrl">,
  ) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const token = useSyncExternalStore(
    subscribe,
    getTokenSnapshot,
    getServerSnapshot,
  );
  const userRaw = useSyncExternalStore(
    subscribe,
    getUserSnapshot,
    getServerSnapshot,
  );

  const user = useMemo(() => {
    if (!userRaw) return null;
    try {
      return normalizeAuthUser(JSON.parse(userRaw) as unknown);
    } catch {
      return null;
    }
  }, [userRaw]);

  const login = useCallback(
    (params: {
      accessToken: string;
      refreshToken: string;
      user: AuthUser;
    }) => {
      setSession(params);
      emitAuthChange();
    },
    [],
  );

  const logout = useCallback(() => {
    clearSession();
    emitAuthChange();
  }, []);

  const updateTenantSession = useCallback(
    (tenant: Pick<Tenant, "id" | "name" | "logoUrl">) => {
      if (!user) return;
      updateStoredUser({
        ...user,
        tenant_id: tenant.id,
        tenant,
      });
      emitAuthChange();
    },
    [user],
  );

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading: false,
      isAuthenticated: Boolean(token),
      tenantId: user?.tenant_id ?? null,
      login,
      logout,
      updateTenantSession,
    }),
    [user, token, login, logout, updateTenantSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

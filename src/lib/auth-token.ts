import { getTenantById } from "@/features/tenants/mocks/tenants";
import {
  DEFAULT_TENANT_ID,
  type Tenant,
} from "@/features/tenants/types/tenant";

export const AUTH_TOKEN_KEY = "giro_access_token";
export const AUTH_REFRESH_KEY = "giro_refresh_token";
export const AUTH_USER_KEY = "giro_user";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  tenant_id: string;
  tenant: Pick<Tenant, "id" | "name" | "logoUrl">;
};

function toTenantSnapshot(
  tenant: Tenant,
): Pick<Tenant, "id" | "name" | "logoUrl"> {
  return {
    id: tenant.id,
    name: tenant.name,
    logoUrl: tenant.logoUrl,
  };
}

/** Ensures older localStorage sessions get a valid tenant shape. */
export function normalizeAuthUser(raw: unknown): AuthUser | null {
  if (!raw || typeof raw !== "object") return null;

  const value = raw as Partial<AuthUser> & { tenant?: Partial<Tenant> | null };
  if (!value.id || !value.email || !value.name) return null;

  const tenantId = value.tenant_id ?? value.tenant?.id ?? DEFAULT_TENANT_ID;
  const storedTenant = getTenantById(tenantId);
  const fallback = getTenantById(DEFAULT_TENANT_ID);

  const tenantSource = storedTenant ?? fallback;
  if (!tenantSource) return null;

  const tenant =
    value.tenant?.id && value.tenant.name
      ? {
          id: value.tenant.id,
          name: value.tenant.name,
          logoUrl: value.tenant.logoUrl ?? tenantSource.logoUrl ?? null,
        }
      : toTenantSnapshot(tenantSource);

  return {
    id: value.id,
    name: value.name,
    email: value.email,
    role: value.role ?? "user",
    tenant_id: tenant.id,
    tenant,
  };
}

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(AUTH_USER_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    const user = normalizeAuthUser(parsed);
    if (user) {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    }
    return user;
  } catch {
    return null;
  }
}

export function getCurrentTenantId(): string | null {
  return getStoredUser()?.tenant_id ?? null;
}

export function setSession(params: {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}) {
  localStorage.setItem(AUTH_TOKEN_KEY, params.accessToken);
  localStorage.setItem(AUTH_REFRESH_KEY, params.refreshToken);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(params.user));
}

export function updateStoredUser(user: AuthUser) {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_REFRESH_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

export function isAuthenticated(): boolean {
  return Boolean(getAccessToken());
}

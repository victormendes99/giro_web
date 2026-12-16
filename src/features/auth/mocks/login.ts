import type { LoginResponse } from "@/features/auth/types/auth";
import type { LoginInput } from "@/features/auth/schemas/login-schema";
import { getTenantById } from "@/features/tenants/mocks/tenants";
import { DEFAULT_TENANT_ID } from "@/features/tenants/types/tenant";

const MOCK_USER = {
  id: "usr_1",
  name: "Admin Giro",
  email: "admin@giro.app",
  role: "admin",
  tenant_id: DEFAULT_TENANT_ID,
};

export async function loginRequest(input: LoginInput): Promise<LoginResponse> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  if (input.email === "admin@giro.app" && input.password === "giro123") {
    const tenant = getTenantById(DEFAULT_TENANT_ID);
    if (!tenant) {
      throw new Error("TENANT_NOT_FOUND");
    }

    return {
      access_token: "mock.jwt.access.token",
      refresh_token: "mock.jwt.refresh.token",
      token_type: "bearer",
      user: {
        ...MOCK_USER,
        tenant: {
          id: tenant.id,
          name: tenant.name,
          logoUrl: tenant.logoUrl,
        },
      },
    };
  }

  throw new Error("INVALID_CREDENTIALS");
}

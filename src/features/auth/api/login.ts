import { loginRequest } from "@/features/auth/mocks/login";
import type { LoginInput } from "@/features/auth/schemas/login-schema";
import type { LoginResponse } from "@/features/auth/types/auth";

/** Swap mock for `apiClient('/auth/login', ...)` when FastAPI is ready. */
export async function loginApi(input: LoginInput): Promise<LoginResponse> {
  return loginRequest(input);
}

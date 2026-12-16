import type { AuthUser } from "@/lib/auth-token";

export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  token_type: "bearer";
  user: AuthUser;
};

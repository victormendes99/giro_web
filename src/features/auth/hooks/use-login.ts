"use client";

import { useMutation } from "@tanstack/react-query";
import { loginApi } from "@/features/auth/api/login";
import { useAuth } from "@/providers/auth-provider";

export function useLogin() {
  const { login } = useAuth();

  return useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      login({
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        user: data.user,
      });
    },
  });
}

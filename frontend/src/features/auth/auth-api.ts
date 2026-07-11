import { apiFetch, ApiError } from "@/lib/api-client";
import type { ApiResponse } from "@/lib/api-client";
import type {
  BackendAuthResponse,
  LoginResponse,
} from "@/features/auth/auth-types";
import type { LoginFormValues } from "@/features/auth/auth-schema";

export const authApi = {
  async login(credentials: LoginFormValues): Promise<LoginResponse> {
    const response = await apiFetch("/api/auth/login", {
      method: "POST",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const payload = (await response.json()) as ApiResponse<BackendAuthResponse>;
    const data = payload.data;

    if (!payload.success || !data?.token) {
      throw new ApiError(
        payload.message ?? "Không nhận được thông tin đăng nhập từ máy chủ.",
        response.status,
        payload,
      );
    }

    return {
      token: data.token,
      user: {
        id: data.userId,
        email: data.email,
        username: data.email,
        fullName: data.fullName,
        role: data.roles[0],
        roles: data.roles,
      },
    };
  },
};

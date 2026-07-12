import { apiFetch } from "@/lib/api/api-client";
import type { ApiResponse } from "@/lib/api/api-types";
import type {
  BackendAuthResponse,
  LoginResponse,
} from "../types/auth-types";
import type { LoginFormValues } from "../schemas/login-schema";
import type { RegisterFormValues } from "../schemas/register-schema";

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
      const { ApiError } = await import("@/lib/api/api-error");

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
        isFirstLogin: data.isFirstLogin,
      },
    };
  },

  async logout(): Promise<void> {
    await apiFetch("/api/auth/logout", {
      method: "POST",
    });
  },

  async register(data: RegisterFormValues): Promise<LoginResponse> {
    const response = await apiFetch("/api/auth/register", {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const payload = (await response.json()) as ApiResponse<BackendAuthResponse>;
    const res = payload.data;

    if (!payload.success || !res?.token) {
      const { ApiError } = await import("@/lib/api/api-error");
      throw new ApiError(
        payload.message ?? "Không thể tạo tài khoản. Vui lòng thử lại.",
        response.status,
        payload,
      );
    }

    return {
      token: res.token,
      user: {
        id: res.userId,
        email: res.email,
        username: res.email,
        fullName: res.fullName,
        role: res.roles[0],
        roles: res.roles,
        isFirstLogin: res.isFirstLogin,
      },
    };
  },

  async changePasswordFirstLogin(newPassword: string): Promise<void> {
    const response = await apiFetch("/api/auth/first-login/change-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newPassword }),
    });

    const payload = (await response.json()) as ApiResponse<void>;
    if (!payload.success) {
      const { ApiError } = await import("@/lib/api/api-error");
      throw new ApiError(
        payload.message ?? "Không thể đổi mật khẩu.",
        response.status,
        payload,
      );
    }
  },
};

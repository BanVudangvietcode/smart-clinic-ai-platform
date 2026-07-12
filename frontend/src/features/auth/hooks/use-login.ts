"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { authApi } from "../api/auth-api";
import { useAuthStore } from "../stores/auth-store";

export function useLoginMutation() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { showToast } = useToast();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ user, token }) => {
      setAuth(user, token);
      showToast({
        type: "success",
        title: "Đăng nhập thành công",
        message: "Phiên làm việc đã được xác thực. Đang chuyển hướng...",
      });
      const role = user.roles?.[0] ?? user.role ?? "";
      let destination = "/dashboard";
      if (role === "ROLE_PATIENT") destination = "/patient";
      else if (role === "ROLE_RECEPTIONIST") destination = "/receptionist";
      window.setTimeout(() => router.push(destination), 900);
    },
    onError: (error) => {
      showToast({
        type: "error",
        title: "Không thể đăng nhập",
        message:
          error instanceof Error
            ? error.message
            : "Vui lòng kiểm tra lại tài khoản và mật khẩu.",
      });
    },
  });
}

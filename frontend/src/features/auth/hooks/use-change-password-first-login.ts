"use client";

import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/components/ui/toast";
import { authApi } from "../api/auth-api";
import { useAuthStore } from "../stores/auth-store";

export function useChangePasswordFirstLoginMutation() {
  const { showToast } = useToast();
  const setAuth = useAuthStore((state) => state.setAuth);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  return useMutation({
    mutationFn: authApi.changePasswordFirstLogin,
    onSuccess: () => {
      // Update store to reflect isFirstLogin = false
      if (user && token) {
        setAuth({ ...user, isFirstLogin: false }, token);
      }
      showToast({
        type: "success",
        title: "Đổi mật khẩu thành công",
        message: "Cập nhật mật khẩu mới thành công. Bạn có thể sử dụng hệ thống.",
      });
    },
    onError: (error) => {
      showToast({
        type: "error",
        title: "Không thể đổi mật khẩu",
        message:
          error instanceof Error
            ? error.message
            : "Có lỗi xảy ra vui lòng thử lại.",
      });
    },
  });
}

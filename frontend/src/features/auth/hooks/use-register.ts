"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { authApi } from "../api/auth-api";
import { useAuthStore } from "../stores/auth-store";

export function useRegisterMutation() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { showToast } = useToast();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: ({ user, token }) => {
      setAuth(user, token);
      showToast({
        type: "success",
        title: "Đăng ký thành công",
        message: "Tài khoản đã được tạo. Đang chuyển đến trang bệnh nhân...",
      });
      window.setTimeout(() => router.push("/patient"), 900);
    },
    onError: (error) => {
      showToast({
        type: "error",
        title: "Không thể đăng ký",
        message:
          error instanceof Error
            ? error.message
            : "Vui lòng kiểm tra lại thông tin và thử lại.",
      });
    },
  });
}

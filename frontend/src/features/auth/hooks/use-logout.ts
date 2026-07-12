"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toast";
import { authApi } from "../api/auth-api";
import { useAuthStore } from "../stores/auth-store";

export function useLogoutMutation() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const { showToast } = useToast();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      logout();
      showToast({
        type: "success",
        title: "Đăng xuất thành công",
        message: "Phiên làm việc đã được đóng. Hẹn gặp lại!",
      });
      window.setTimeout(() => router.push("/login"), 900);
    },
    onError: () => {
      // Server call failed, but still clear session on client side
      logout();
      showToast({
        type: "success",
        title: "Đăng xuất thành công",
        message: "Phiên làm việc đã được đóng. Hẹn gặp lại!",
      });
      window.setTimeout(() => router.push("/login"), 900);
    },
  });
}

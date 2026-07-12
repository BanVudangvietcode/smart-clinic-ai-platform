"use client";

import { useState } from "react";
import { useAuthStore } from "../stores/auth-store";
import { useChangePasswordFirstLoginMutation } from "../hooks/use-change-password-first-login";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ForceChangePasswordModal() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const mutation = useChangePasswordFirstLoginMutation();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // Chỉ hiển thị khi đã đăng nhập và isFirstLogin là true
  if (!isAuthenticated || !user || !user.isFirstLogin) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự");
      return;
    }

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }

    mutation.mutate(password);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[var(--radius-xl)] bg-[var(--color-canvas-pure)] p-6 shadow-2xl">
        <div className="mb-6 space-y-2 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--color-surface-warm)] text-red-500">
            <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor">
              <path d="M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Zm-80-72v24a8,8,0,0,1-16,0V136a8,8,0,0,1,16,0Z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            Cập nhật mật khẩu
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Đây là lần đăng nhập đầu tiên của bạn. Vì lý do bảo mật, vui lòng tạo mật khẩu mới để tiếp tục sử dụng hệ thống.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Input
              label="Mật khẩu mới"
              type="password"
              placeholder="Mật khẩu mới"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={mutation.isPending}
            />
          </div>
          <div className="space-y-1">
            <Input
              label="Xác nhận mật khẩu mới"
              type="password"
              placeholder="Xác nhận mật khẩu mới"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={mutation.isPending}
            />
          </div>

          {error && (
            <p className="text-sm font-medium text-red-500">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={mutation.isPending}>
            {mutation.isPending ? "Đang cập nhật..." : "Cập nhật mật khẩu"}
          </Button>
        </form>
      </div>
    </div>
  );
}

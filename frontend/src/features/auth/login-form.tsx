"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { authApi } from "@/features/auth/auth-api";
import {
  loginSchema,
  type LoginFormValues,
} from "@/features/auth/auth-schema";
import { useAuthStore } from "@/stores/auth-store";

export function LoginForm() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { dirtyFields, errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ user, token }) => {
      setAuth(user, token);
      showToast({
        type: "success",
        title: "Đăng nhập thành công",
        message:
          "Phiên làm việc đã được xác thực. Đang chuyển về bảng điều khiển.",
      });
      window.setTimeout(() => router.push("/dashboard"), 900);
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

  const emailState = errors.email
    ? "error"
    : dirtyFields.email
      ? "success"
      : "default";

  const emailHint = errors.email
    ? errors.email.message
    : dirtyFields.email
      ? "Email hợp lệ."
      : undefined;

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas-pure)] p-8 sm:p-10">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-pastel-green-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-pastel-green-text)]">
            Portal
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
            Secure session
          </span>
        </div>
        <div className="space-y-2">
          <h2 className="heading-editorial text-3xl font-semibold">
            Đăng nhập vào Smart Clinic
          </h2>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            Sử dụng tài khoản nội bộ để truy cập lịch hẹn, hồ sơ bệnh nhân và
            các công cụ vận hành phòng khám.
          </p>
        </div>
      </div>

      <form
        className="mt-8 space-y-5"
        onSubmit={handleSubmit(
          (values) => loginMutation.mutate(values),
          () =>
            showToast({
              type: "error",
              title: "Thiếu thông tin đăng nhập",
              message:
                "Vui lòng nhập tài khoản và mật khẩu hợp lệ trước khi tiếp tục.",
            }),
        )}
      >
        <Input
          label="Email đăng nhập"
          type="email"
          autoComplete="email"
          placeholder="nhanvien@smartclinic.vn"
          state={emailState as "default" | "error" | "success"}
          hint={emailHint}
          {...register("email")}
        />

        <Input
          label="Mật khẩu"
          type="password"
          autoComplete="current-password"
          placeholder="Nhập mật khẩu tài khoản"
          state={errors.password ? "error" : "default"}
          hint={errors.password?.message}
          {...register("password")}
        />

        {loginMutation.isError ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-pastel-red-border)] bg-[var(--color-pastel-red-bg)] px-4 py-3 text-sm leading-6 text-[var(--color-pastel-red-text)]">
            Đăng nhập chưa thành công. Vui lòng kiểm tra lại thông tin và thử
            lần nữa.
          </div>
        ) : null}

        <Button
          type="submit"
          loading={loginMutation.isPending}
          className="w-full"
        >
          {loginMutation.isPending
            ? "Đang kiểm tra thông tin..."
            : "Đăng nhập"}
        </Button>
      </form>
    </div>
  );
}

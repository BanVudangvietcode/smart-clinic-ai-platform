"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/ui/toast";
import { authApi } from "@/lib/api/client";
import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/schemas/authSchema";
import { useAuthStore } from "@/lib/store/authStore";

export default function LoginPage() {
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
        message: "Phiên làm việc đã được xác thực. Đang chuyển về bảng điều khiển.",
      });
      window.setTimeout(() => router.push("/"), 900);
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

  const emailInputClass = errors.email
    ? "border-[#E89A9D] bg-[#FDEBEC] focus:border-[#9F2F2D]"
    : dirtyFields.email
      ? "border-[#AFCFA9] bg-[#EDF3EC] focus:border-[#346538]"
      : "border-[#EAEAEA] bg-[#FBFBFA] focus:border-[#111111]";

  return (
    <>
      <div className="rounded-xl border border-[#EAEAEA] bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-10">
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="w-fit rounded-full bg-[#EDF3EC] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[#346538]">
              Portal
            </p>
            <span className="text-xs font-medium uppercase tracking-[0.05em] text-[#A6A4A0]">
              Secure session
            </span>
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-semibold leading-tight text-[#111111]">
              Đăng nhập vào Smart Clinic
            </h2>
            <p className="text-sm leading-6 text-[#787774]">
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
                message: "Vui lòng nhập tài khoản và mật khẩu hợp lệ trước khi tiếp tục.",
              }),
          )}
        >
          <div className="space-y-2">
            <label
              className="text-sm font-medium text-[#2F3437]"
              htmlFor="email"
            >
              Email đăng nhập
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className={`h-11 w-full rounded-md border px-3 text-sm text-[#111111] outline-none transition-colors placeholder:text-[#A6A4A0] ${emailInputClass}`}
              placeholder="nhanvien@smartclinic.vn"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            {errors.email ? (
              <p className="text-sm text-[#9F2F2D]">
                {errors.email.message}
              </p>
            ) : dirtyFields.email ? (
              <p className="text-sm text-[#346538]">Email hợp lệ.</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label
              className="text-sm font-medium text-[#2F3437]"
              htmlFor="password"
            >
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="h-11 w-full rounded-md border border-[#EAEAEA] bg-[#FBFBFA] px-3 text-sm text-[#111111] outline-none transition-colors placeholder:text-[#A6A4A0] focus:border-[#111111]"
              placeholder="Nhập mật khẩu tài khoản"
              aria-invalid={Boolean(errors.password)}
              {...register("password")}
            />
          </div>

          {loginMutation.isError ? (
            <div className="rounded-lg border border-[#FDEBEC] bg-[#FDEBEC] px-4 py-3 text-sm leading-6 text-[#9F2F2D]">
              Đăng nhập chưa thành công. Vui lòng kiểm tra lại thông tin và thử
              lần nữa.
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="h-11 w-full rounded-md bg-[#111111] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#333333] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#787774]"
          >
            {loginMutation.isPending
              ? "Đang kiểm tra thông tin..."
              : "Đăng nhập"}
          </button>
        </form>
      </div>
    </>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/register-schema";
import { useRegisterMutation } from "../hooks/use-register";

export function RegisterForm() {
  const { showToast } = useToast();
  const registerMutation = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      phone: "",
    },
  });

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas-pure)] p-8 sm:p-10">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-pastel-blue-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-pastel-blue-text)]">
            Bệnh nhân
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
            Tạo tài khoản
          </span>
        </div>
        <div className="space-y-2">
          <h2 className="heading-editorial text-3xl font-semibold">
            Đăng ký tài khoản
          </h2>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            Tạo tài khoản bệnh nhân để đặt lịch hẹn và theo dõi hồ sơ sức khỏe của bạn.
          </p>
        </div>
      </div>

      <form
        className="mt-8 space-y-5"
        onSubmit={handleSubmit(
          (values) => registerMutation.mutate(values),
          () =>
            showToast({
              type: "error",
              title: "Thiếu thông tin",
              message: "Vui lòng điền đầy đủ thông tin hợp lệ trước khi tiếp tục.",
            }),
        )}
      >
        <Input
          label="Họ và tên"
          type="text"
          autoComplete="name"
          placeholder="Nguyễn Văn A"
          state={errors.fullName ? "error" : "default"}
          hint={errors.fullName?.message}
          {...register("fullName")}
        />

        <Input
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="example@email.com"
          state={errors.email ? "error" : "default"}
          hint={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Mật khẩu"
          type="password"
          autoComplete="new-password"
          placeholder="Tối thiểu 6 ký tự"
          state={errors.password ? "error" : "default"}
          hint={errors.password?.message}
          {...register("password")}
        />

        <Input
          label="Số điện thoại (tuỳ chọn)"
          type="tel"
          autoComplete="tel"
          placeholder="0901 234 567"
          state={errors.phone ? "error" : "default"}
          hint={errors.phone?.message}
          {...register("phone")}
        />

        {registerMutation.isError ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-pastel-red-border)] bg-pastel-red-bg px-4 py-3 text-sm leading-6 text-pastel-red-text">
            {registerMutation.error instanceof Error
              ? registerMutation.error.message
              : "Đăng ký chưa thành công. Vui lòng kiểm tra lại thông tin."}
          </div>
        ) : null}

        <Button
          type="submit"
          loading={registerMutation.isPending}
          className="w-full"
        >
          {registerMutation.isPending ? "Đang tạo tài khoản..." : "Đăng ký"}
        </Button>
      </form>
    </div>
  );
}

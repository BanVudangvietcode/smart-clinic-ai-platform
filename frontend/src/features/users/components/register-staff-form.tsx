"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { staffApi } from "@/features/users/api/staff-api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const doctorSchema = z.object({
  fullName: z.string().min(1, "Vui lòng nhập họ và tên."),
  email: z.string().email("Email không hợp lệ."),
  password: z.string().min(1, "Vui lòng nhập mật khẩu."),
  phone: z.string().regex(/^\d*$/, "Số điện thoại chỉ được chứa chữ số.").optional(),
  specialty: z.string().min(1, "Vui lòng nhập chuyên khoa."),
  licenseNumber: z.string().optional(),
  degree: z.string().optional(),
  bio: z.string().optional(),
});

const receptionistSchema = z.object({
  fullName: z.string().min(1, "Vui lòng nhập họ và tên."),
  email: z.string().email("Email không hợp lệ."),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự."),
  phone: z.string().regex(/^\d*$/, "Số điện thoại chỉ được chứa chữ số.").optional(),
  shift: z.string().optional(),
});

export function RegisterStaffForm({
  isOpen,
  onClose,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}) {
  const [role, setRole] = useState<"DOCTOR" | "RECEPTIONIST">("DOCTOR");
  const { showToast } = useToast();

  const doctorForm = useForm<z.infer<typeof doctorSchema>>({
    resolver: zodResolver(doctorSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: { fullName: "", email: "", password: "", phone: "", specialty: "", licenseNumber: "", degree: "", bio: "" },
  });

  const receptionistForm = useForm<z.infer<typeof receptionistSchema>>({
    resolver: zodResolver(receptionistSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: { fullName: "", email: "", password: "", phone: "", shift: "" },
  });

  const queryClient = useQueryClient();

  const doctorMutation = useMutation({
    mutationFn: staffApi.registerDoctor,
    onSuccess: () => {
      showToast({ type: "success", title: "Thành công", message: "Đã tạo tài khoản bác sĩ." });
      doctorForm.reset();
      if (onSuccess) {
        onSuccess();
      } else {
        queryClient.invalidateQueries({ queryKey: ["staff"] });
        onClose();
      }
    },
    onError: (err: Error) => showToast({ type: "error", title: "Lỗi", message: err.message }),
  });

  const receptionistMutation = useMutation({
    mutationFn: staffApi.registerReceptionist,
    onSuccess: () => {
      showToast({ type: "success", title: "Thành công", message: "Đã tạo tài khoản lễ tân." });
      receptionistForm.reset();
      if (onSuccess) {
        onSuccess();
      } else {
        queryClient.invalidateQueries({ queryKey: ["staff"] });
        onClose();
      }
    },
    onError: (err: Error) => showToast({ type: "error", title: "Lỗi", message: err.message }),
  });

  const onSubmitDoctor = (values: z.infer<typeof doctorSchema>) => doctorMutation.mutate(values);
  const onSubmitReceptionist = (values: z.infer<typeof receptionistSchema>) => receptionistMutation.mutate(values);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6">
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-canvas-pure)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-4">
          <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">
            Thêm nhân sự mới
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]"
          >
            <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor">
              <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          <div className="mb-6 flex overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-surface-warm)] p-1">
            <button
              className={`flex-1 rounded-[var(--radius-md)] py-2.5 text-sm font-semibold transition-all ${role === "DOCTOR"
                  ? "bg-[var(--color-canvas-pure)] text-[var(--color-primary)] shadow-sm"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
                }`}
              onClick={(e) => { e.preventDefault(); setRole("DOCTOR"); }}
            >
              Bác sĩ
            </button>
            <button
              className={`flex-1 rounded-[var(--radius-md)] py-2.5 text-sm font-semibold transition-all ${role === "RECEPTIONIST"
                  ? "bg-[var(--color-canvas-pure)] text-[var(--color-primary)] shadow-sm"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]"
                }`}
              onClick={(e) => { e.preventDefault(); setRole("RECEPTIONIST"); }}
            >
              Lễ tân
            </button>
          </div>

          {role === "DOCTOR" ? (
            <form onSubmit={doctorForm.handleSubmit(onSubmitDoctor)} className="space-y-4">
              <Input label="Họ và tên" state={doctorForm.formState.errors.fullName ? "error" : "default"} hint={doctorForm.formState.errors.fullName?.message} {...doctorForm.register("fullName")} />
              <Input label="Email" type="email" state={doctorForm.formState.errors.email ? "error" : "default"} hint={doctorForm.formState.errors.email?.message} {...doctorForm.register("email")} />
              <Input label="Mật khẩu" type="password" state={doctorForm.formState.errors.password ? "error" : "default"} hint={doctorForm.formState.errors.password?.message} {...doctorForm.register("password")} />
              <Input label="Số điện thoại" state={doctorForm.formState.errors.phone ? "error" : "default"} hint={doctorForm.formState.errors.phone?.message} {...doctorForm.register("phone")} />
              <Input label="Chuyên khoa" state={doctorForm.formState.errors.specialty ? "error" : "default"} hint={doctorForm.formState.errors.specialty?.message} {...doctorForm.register("specialty")} />
              <Input label="Trình độ (ví dụ: Thạc sĩ, Tiến sĩ)" state={doctorForm.formState.errors.degree ? "error" : "default"} hint={doctorForm.formState.errors.degree?.message} {...doctorForm.register("degree")} />
              <Input label="Số giấy phép (tuỳ chọn)" state={doctorForm.formState.errors.licenseNumber ? "error" : "default"} hint={doctorForm.formState.errors.licenseNumber?.message} {...doctorForm.register("licenseNumber")} />
              <Button type="submit" loading={doctorMutation.isPending} className="w-full">Lưu thông tin</Button>
            </form>
          ) : (
            <form onSubmit={receptionistForm.handleSubmit(onSubmitReceptionist)} className="space-y-4">
              <Input label="Họ và tên" state={receptionistForm.formState.errors.fullName ? "error" : "default"} hint={receptionistForm.formState.errors.fullName?.message} {...receptionistForm.register("fullName")} />
              <Input label="Email" type="email" state={receptionistForm.formState.errors.email ? "error" : "default"} hint={receptionistForm.formState.errors.email?.message} {...receptionistForm.register("email")} />
              <Input label="Mật khẩu" type="password" state={receptionistForm.formState.errors.password ? "error" : "default"} hint={receptionistForm.formState.errors.password?.message} {...receptionistForm.register("password")} />
              <Input label="Số điện thoại" state={receptionistForm.formState.errors.phone ? "error" : "default"} hint={receptionistForm.formState.errors.phone?.message} {...receptionistForm.register("phone")} />
              <Input label="Ca làm việc (tuỳ chọn)" state={receptionistForm.formState.errors.shift ? "error" : "default"} hint={receptionistForm.formState.errors.shift?.message} {...receptionistForm.register("shift")} />
              <Button type="submit" loading={receptionistMutation.isPending} className="w-full">Lưu thông tin</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

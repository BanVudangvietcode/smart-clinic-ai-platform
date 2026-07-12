import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Đăng ký",
  description: "Tạo tài khoản bệnh nhân trên hệ thống Smart Clinic.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}

import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description: "Đăng nhập vào hệ thống quản lý phòng khám Smart Clinic.",
};

export default function LoginPage() {
  return <LoginForm />;
}

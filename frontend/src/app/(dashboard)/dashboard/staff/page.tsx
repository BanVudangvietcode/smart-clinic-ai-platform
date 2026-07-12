import type { Metadata } from "next";
import { StaffList } from "@/features/users";

export const metadata: Metadata = {
  title: "Quản lý nhân sự | Smart Clinic",
  description: "Quản lý tài khoản bác sĩ và lễ tân",
};

export default function StaffManagementPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="heading-editorial text-3xl font-semibold">Nhân sự</h1>
        <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
          Quản lý tài khoản cho nhân viên y tế và nhân viên vận hành.
        </p>
      </div>

      <StaffList />
    </div>
  );
}

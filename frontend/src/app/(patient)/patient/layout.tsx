import { RoleGuard } from "@/components/auth/role-guard";
import type { ReactNode } from "react";

export default function PatientLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard allowedRoles={["ROLE_PATIENT"]}>
      {children}
    </RoleGuard>
  );
}

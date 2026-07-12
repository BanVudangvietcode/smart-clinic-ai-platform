import { RoleGuard } from "@/components/auth/role-guard";
import type { ReactNode } from "react";

export default function ReceptionistLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard allowedRoles={["ROLE_RECEPTIONIST"]}>
      {children}
    </RoleGuard>
  );
}

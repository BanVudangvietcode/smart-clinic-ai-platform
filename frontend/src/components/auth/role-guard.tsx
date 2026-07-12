"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/features/auth/stores/auth-store";
import type { ReactNode } from "react";

/**
 * Map mỗi role tới trang home của role đó.
 */
const roleHomeMap: Record<string, string> = {
  ROLE_PATIENT: "/patient",
  ROLE_RECEPTIONIST: "/receptionist",
  ROLE_DOCTOR: "/dashboard",
  ROLE_ADMIN: "/dashboard",
};

function getHomeForRole(role: string): string {
  return roleHomeMap[role] ?? "/dashboard";
}

type RoleGuardProps = {
  /** Role được phép truy cập trang này (ví dụ "ROLE_PATIENT") */
  allowedRoles: string[];
  children: ReactNode;
};

/**
 * Bao bọc một trang/layout và redirect về đúng trang home
 * nếu user không có role được phép.
 */
export function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Chưa có auth → về trang login
    if (!isAuthenticated || !user) {
      router.replace("/login");
      return;
    }

    const userRole = user.roles?.[0] ?? user.role ?? "";

    // Role không được phép → redirect về trang home của role đó
    if (!allowedRoles.includes(userRole)) {
      router.replace(getHomeForRole(userRole));
    }
  }, [mounted, isAuthenticated, user, allowedRoles, router]);

  // Đợi mount xong (để Zustand load xong từ localStorage) tránh redirect nhầm
  if (!mounted) {
    return null;
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const userRole = user.roles?.[0] ?? user.role ?? "";
  if (!allowedRoles.includes(userRole)) {
    return null;
  }

  return <>{children}</>;
}

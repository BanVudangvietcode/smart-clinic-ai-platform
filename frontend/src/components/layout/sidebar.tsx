"use client";

import { cn } from "@/lib/utils/cn";
import { usePathname } from "next/navigation";

import type { ReactNode } from "react";
import { useAuthStore } from "@/features/auth/stores/auth-store";

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
  roles?: string[];
};

const navItems: NavItem[] = [
  {
    label: "Tổng quan",
    href: "/dashboard",
    icon: (
      <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,96a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,96Zm0,32a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,128Zm0,32a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,160Z" />
      </svg>
    ),
  },
  {
    label: "Lịch hẹn",
    href: "/dashboard/appointments",
    icon: (
      <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V208ZM152,128a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,128Zm0,32a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,160Z" />
      </svg>
    ),
  },
  {
    label: "Bệnh nhân",
    href: "/dashboard/patients",
    icon: (
      <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8C55.71,192.33,83.2,176,128,176s72.29,16.33,89.07,44a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
      </svg>
    ),
  },
  {
    label: "Vận hành",
    href: "/dashboard/operations",
    icon: (
      <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187.11,168a8,8,0,0,0-4.9,3.13q-1.77,2.41-3.78,4.67a8,8,0,0,0-1.93,5.52l2.52,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L109.45,210.1a91.57,91.57,0,0,1-15-6.23L88,181.36a8,8,0,0,0-3.13-4.9q-2.41-1.77-4.67-3.78a8,8,0,0,0-5.52-1.93l-22.58,2.52a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L45.9,103.45a91.57,91.57,0,0,1,6.23-15L74.62,88a8,8,0,0,0,4.9-3.13q1.77-2.41,3.78-4.67a8,8,0,0,0,1.93-5.52L82.71,52.1a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L152.55,45.9a91.57,91.57,0,0,1,15,6.23L168,74.62a8,8,0,0,0,3.13,4.9q2.41,1.77,4.67,3.78a8,8,0,0,0,5.52,1.93l22.58-2.52a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.9,123.66Z" />
      </svg>
    ),
  },
  {
    label: "Nhân sự",
    href: "/dashboard/staff",
    roles: ["ROLE_ADMIN"],
    icon: (
      <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d="M128,136a40,40,0,1,0-40-40A40,40,0,0,0,128,136Zm0-64a24,24,0,1,1-24,24A24,24,0,0,1,128,72ZM216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM183.67,175.76C174.52,163.6,152.88,152,128,152s-46.52,11.6-55.67,23.76a8,8,0,0,0,12.74,9.6c6.24-8.32,23.67-17.36,42.93-17.36s36.69,9,42.93,17.36a8,8,0,0,0,12.74-9.6Z" />
      </svg>
    ),
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const userRole = user?.roles?.[0] ?? user?.role ?? "";

  const filteredItems = navItems.filter(
    (item) => !item.roles || item.roles.includes(userRole)
  );

  return (
    <aside className="flex h-full w-[240px] flex-col border-r border-[var(--color-border)] bg-[var(--color-canvas-pure)]">
      {/* Brand */}
      <div className="flex h-14 items-center gap-2.5 border-b border-[var(--color-border)] px-5">
        <div className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-text-primary)]">
          <span className="text-xs font-bold text-white">SC</span>
        </div>
        <span className="text-sm font-semibold text-[var(--color-text-primary)]">
          Smart Clinic
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {filteredItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)]",
                    isActive
                      ? "bg-[var(--color-surface-warm)] text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text-primary)]",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.icon}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-[var(--color-border)] px-5 py-4">
        <p className="text-xs text-[var(--color-text-muted)]">
          Smart Clinic v0.1
        </p>
      </div>
    </aside>
  );
}

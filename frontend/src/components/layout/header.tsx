"use client";

import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useLogoutMutation } from "@/features/auth/hooks/use-logout";
import { Button } from "@/components/ui/button";

export function Header() {
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();

  return (
    <header className="flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-canvas-pure)] px-6">
      {/* Left: breadcrumb area */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-[var(--color-text-muted)]">Workspace</span>
        <span className="text-[var(--color-text-muted)]">/</span>
        <span className="font-medium text-[var(--color-text-primary)]">
          Tổng quan
        </span>
      </div>

      {/* Right: user info & logout */}
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <div className="text-xs font-semibold text-[var(--color-text-primary)]">
                {user.fullName}
              </div>
              <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">
                {user.role}
              </div>
            </div>

            <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
              <span className="text-xs font-bold text-[var(--color-text-secondary)]">
                {user.fullName ? user.fullName.charAt(0).toUpperCase() : "U"}
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              loading={logoutMutation.isPending}
              onClick={() => logoutMutation.mutate()}
              className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            >
              {!logoutMutation.isPending && (
                <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" className="mr-1" aria-hidden="true">
                  <path d="M124,116V40a16,16,0,0,0-16-16H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16h68a16,16,0,0,0,16-16V140a8,8,0,0,1,16,0v76a32,32,0,0,1-32,32H40a32,32,0,0,1-32-32V40A32,32,0,0,1,40,8h68a32,32,0,0,1,32,32v76a8,8,0,0,1-16,0Zm125.66,4.69-40-40a8,8,0,0,0-11.32,11.31L212.69,120H128a8,8,0,0,0,0,16h84.69l-18.35,18.34a8,8,0,0,0,11.32,11.31l40-40A8,8,0,0,0,249.66,120.69Z" />
                </svg>
              )}
              Đăng xuất
            </Button>
          </div>
        ) : (
          <kbd className="hidden sm:inline-flex">
            <span className="text-[var(--color-text-muted)]">Ctrl</span>
            <span className="text-[var(--color-text-muted)]">+</span>
            <span className="text-[var(--color-text-muted)]">K</span>
          </kbd>
        )}
      </div>
    </header>
  );
}

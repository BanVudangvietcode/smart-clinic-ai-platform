"use client";

import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useLogoutMutation } from "@/features/auth/hooks/use-logout";

export function ReceptionistHeader() {
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();

  return (
    <header className="flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-canvas-pure)] px-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-text-primary)]">
          <span className="text-xs font-bold text-white">SC</span>
        </div>
        <span className="text-sm font-semibold text-[var(--color-text-primary)]">
          Smart Clinic
        </span>
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <>
            <div className="hidden text-right sm:block">
              <div className="text-xs font-semibold text-[var(--color-text-primary)]">
                {user.fullName}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                Lễ tân
              </div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
              <span className="text-xs font-bold text-[var(--color-text-secondary)]">
                {user.fullName?.charAt(0).toUpperCase() ?? "R"}
              </span>
            </div>
            <button
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              className="rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-warm)] hover:text-[var(--color-text-primary)]"
            >
              Đăng xuất
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export function ReceptionistDashboard() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)]">
      <ReceptionistHeader />

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg space-y-6 text-center">
          {/* Welcome */}
          <div className="space-y-2">
            <div className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-pastel-green-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-pastel-green-text)]">
              Cổng lễ tân
            </div>
            <h1 className="heading-editorial text-3xl font-semibold">
              Xin chào, {user?.fullName ?? "Lễ tân"}!
            </h1>
            <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
              Chào mừng bạn đến với giao diện quản lý lễ tân Smart Clinic.
              Các tính năng tiếp nhận và điều phối bệnh nhân sẽ được cập nhật tại đây.
            </p>
          </div>

          {/* Placeholder cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas-pure)] p-6">
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                  <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" className="text-[var(--color-text-secondary)]" aria-hidden="true">
                    <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V208ZM152,128a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,128Zm0,32a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,160Z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-[var(--color-text-primary)]">
                  Lịch hẹn hôm nay
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Đang phát triển
                </p>
              </div>
            </div>

            <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas-pure)] p-6">
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                  <svg width="18" height="18" viewBox="0 0 256 256" fill="currentColor" className="text-[var(--color-text-secondary)]" aria-hidden="true">
                    <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8C55.71,192.33,83.2,176,128,176s72.29,16.33,89.07,44a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-[var(--color-text-primary)]">
                  Tiếp nhận bệnh nhân
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Đang phát triển
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

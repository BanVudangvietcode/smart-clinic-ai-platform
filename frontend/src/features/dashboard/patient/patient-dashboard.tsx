"use client";

import { useAuthStore } from "@/features/auth/stores/auth-store";
import { useLogoutMutation } from "@/features/auth/hooks/use-logout";

export function PatientHeader() {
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
                Bệnh nhân
              </div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
              <span className="text-xs font-bold text-[var(--color-text-secondary)]">
                {user.fullName?.charAt(0).toUpperCase() ?? "P"}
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

export function PatientDashboard() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)]">
      <PatientHeader />

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg space-y-6 text-center">
          {/* Welcome */}
          <div className="space-y-2">
            <div className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-pastel-blue-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-pastel-blue-text)]">
              Cổng bệnh nhân
            </div>
            <h1 className="heading-editorial text-3xl font-semibold">
              Xin chào, {user?.fullName ?? "Bệnh nhân"}!
            </h1>
            <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
              Chào mừng bạn đến với hệ thống quản lý phòng khám Smart Clinic.
              Các tính năng dành cho bệnh nhân sẽ sớm được cập nhật tại đây.
            </p>
          </div>

          {/* Placeholder card */}
          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-canvas-pure)] p-8">
            <div className="space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                <svg width="22" height="22" viewBox="0 0 256 256" fill="currentColor" className="text-[var(--color-text-secondary)]" aria-hidden="true">
                  <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V208ZM152,128a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,128Zm0,32a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,160Z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                Lịch hẹn của bạn
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                Tính năng đặt lịch và xem lịch sử khám bệnh đang được phát triển.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

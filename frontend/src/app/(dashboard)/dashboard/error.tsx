"use client";

import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-md space-y-6 text-center">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-pastel-red-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-pastel-red-text)]">
            Error
          </span>
          <h1 className="heading-editorial text-2xl font-semibold">
            Không thể tải trang
          </h1>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            {error.message ||
              "Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại."}
          </p>
        </div>
        <Button onClick={reset}>Thử lại</Button>
      </div>
    </div>
  );
}

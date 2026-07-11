"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md space-y-6 text-center">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-[var(--radius-pill)] bg-[var(--color-pastel-red-bg)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-pastel-red-text)]">
            Error
          </span>
          <h1 className="heading-editorial text-3xl font-semibold">
            Đã xảy ra sự cố
          </h1>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            {error.message || "Trang không thể tải được. Vui lòng thử lại sau."}
          </p>
        </div>
        <Button onClick={reset}>Thử lại</Button>
      </div>
    </main>
  );
}

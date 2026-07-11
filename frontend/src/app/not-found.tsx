import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md space-y-6 text-center">
        <div className="space-y-2">
          <span className="font-mono text-6xl font-bold text-[var(--color-text-muted)]">
            404
          </span>
          <h1 className="heading-editorial text-3xl font-semibold">
            Trang không tồn tại
          </h1>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            Đường dẫn bạn truy cập không có trong hệ thống. Kiểm tra lại URL
            hoặc quay về trang chủ.
          </p>
        </div>
        <Link href="/">
          <Button>Về trang chủ</Button>
        </Link>
      </div>
    </main>
  );
}

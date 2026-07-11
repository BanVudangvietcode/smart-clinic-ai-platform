import { Badge } from "@/components/ui/badge";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="relative z-10 min-h-screen px-6 py-8 sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="hidden lg:block">
            <div className="max-w-lg space-y-10">
              <div className="space-y-5">
                <Badge variant="blue">Smart Clinic Access</Badge>
                <h1 className="heading-editorial-tight text-5xl font-semibold">
                  Đăng nhập an toàn cho đội ngũ vận hành phòng khám.
                </h1>
                <p className="text-base leading-7 text-[var(--color-text-secondary)]">
                  Nhóm trang xác thực được tách riêng để các luồng đăng nhập,
                  đăng ký và khôi phục tài khoản dùng chung một bố cục ổn định,
                  dễ mở rộng khi hệ thống lớn dần.
                </p>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">{children}</section>
        </div>
      </div>
    </main>
  );
}

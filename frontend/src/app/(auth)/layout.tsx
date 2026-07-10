export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-[#FBFBFA] px-6 py-8 text-[#2F3437] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="hidden lg:block">
          <div className="max-w-lg space-y-10">
            <div className="space-y-5">
              <p className="w-fit rounded-full bg-[#E1F3FE] px-3 py-1 text-xs font-semibold uppercase tracking-[0.05em] text-[#1F6C9F]">
                Smart Clinic Access
              </p>
              <h1 className="text-5xl font-semibold leading-[1.08] text-[#111111]">
                Đăng nhập an toàn cho đội ngũ vận hành phòng khám.
              </h1>
              <p className="text-base leading-7 text-[#787774]">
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

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import Link from "next/link";

const features = [
  {
    title: "Quản lý lịch hẹn",
    description:
      "Lên lịch, xác nhận và theo dõi lịch hẹn khám bệnh theo thời gian thực. Hỗ trợ đa bác sĩ và đa phòng khám.",
    badge: "Core",
    badgeVariant: "green" as const,
  },
  {
    title: "Hồ sơ bệnh nhân",
    description:
      "Lưu trữ và truy xuất hồ sơ bệnh nhân có cấu trúc. Tìm kiếm nhanh theo tên, mã hoặc số điện thoại.",
    badge: "Data",
    badgeVariant: "blue" as const,
  },
  {
    title: "Vận hành phòng khám",
    description:
      "Theo dõi doanh thu, thống kê lượt khám, quản lý nhân viên và tồn kho vật tư y tế.",
    badge: "Ops",
    badgeVariant: "yellow" as const,
  },
  {
    title: "Tích hợp API",
    description:
      "Kết nối trực tiếp với Spring Boot backend qua proxy API route. Hỗ trợ xác thực JWT và xử lý lỗi tập trung.",
    badge: "Infra",
    badgeVariant: "neutral" as const,
  },
];

const techStack = [
  { name: "Next.js 16", category: "Framework" },
  { name: "React 19", category: "UI" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS 4", category: "Styling" },
  { name: "TanStack Query", category: "State" },
  { name: "Zustand", category: "Store" },
];

export default function Home() {
  return (
    <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 sm:px-10 lg:px-12">
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="flex flex-1 flex-col justify-center gap-16 py-24 sm:py-32">
        <ScrollReveal>
          <div className="max-w-4xl space-y-6">
            <Badge variant="green">Smart Clinic Workspace</Badge>
            <h1 className="heading-editorial-tight max-w-3xl text-4xl font-semibold sm:text-5xl md:text-6xl">
              Nền tảng quản lý phòng khám sẵn sàng mở rộng.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)] sm:text-lg">
              Cấu trúc frontend đã được chuẩn bị cho lịch hẹn, hồ sơ bệnh
              nhân, vận hành phòng khám và tích hợp API Spring Boot.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/login">
                <Button>Đăng nhập</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="secondary">Xem Dashboard</Button>
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* ── Bento Feature Grid ─────────────────────────────────── */}
        <div className="grid gap-4 md:grid-cols-2">
          {features.map((item, index) => (
            <ScrollReveal key={item.title} index={index + 1}>
              <Card hoverable padding="spacious" className="h-full">
                <div className="space-y-4">
                  <Badge variant={item.badgeVariant}>{item.badge}</Badge>
                  <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── Tech Stack ─────────────────────────────────────────── */}
      <section className="border-t border-[var(--color-border)] py-24 sm:py-32">
        <ScrollReveal>
          <div className="max-w-4xl space-y-8">
            <div className="space-y-3">
              <Badge variant="neutral">Stack</Badge>
              <h2 className="heading-editorial text-3xl font-semibold sm:text-4xl">
                Công nghệ sử dụng
              </h2>
              <p className="max-w-2xl text-base leading-7 text-[var(--color-text-secondary)]">
                Kiến trúc feature-based, server component first, type-safe từ
                API đến UI.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-2 lg:grid-cols-3">
              {techStack.map((tech, index) => (
                <ScrollReveal key={tech.name} index={index}>
                  <div className="flex flex-col gap-1 bg-[var(--color-canvas-pure)] p-6">
                    <span className="text-xs font-medium uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
                      {tech.category}
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {tech.name}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="border-t border-[var(--color-border)] py-8">
        <p className="text-xs text-[var(--color-text-muted)]">
          Smart Clinic Platform v0.1 — Built with Next.js, React, and TypeScript.
        </p>
      </footer>
    </main>
  );
}

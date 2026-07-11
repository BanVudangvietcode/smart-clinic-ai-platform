import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const summaryCards = [
  {
    label: "Lịch hẹn hôm nay",
    value: "—",
    badge: "Live",
    badgeVariant: "green" as const,
  },
  {
    label: "Bệnh nhân đã khám",
    value: "—",
    badge: "Today",
    badgeVariant: "blue" as const,
  },
  {
    label: "Đang chờ khám",
    value: "—",
    badge: "Queue",
    badgeVariant: "yellow" as const,
  },
  {
    label: "Doanh thu tháng",
    value: "—",
    badge: "Revenue",
    badgeVariant: "neutral" as const,
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">
      {/* ── Header ──────────────────────────────────────────────── */}
      <ScrollReveal>
        <div className="space-y-2">
          <h1 className="heading-editorial text-2xl font-semibold sm:text-3xl">
            Tổng quan phòng khám
          </h1>
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
            Dữ liệu vận hành sẽ được hiển thị tại đây khi kết nối backend.
          </p>
        </div>
      </ScrollReveal>

      {/* ── Summary Cards (Bento Grid) ──────────────────────────── */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card, index) => (
          <ScrollReveal key={card.label} index={index}>
            <Card hoverable className="h-full space-y-3">
              <Badge variant={card.badgeVariant}>{card.badge}</Badge>
              <p className="text-2xl font-semibold text-[var(--color-text-primary)]">
                {card.value}
              </p>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {card.label}
              </p>
            </Card>
          </ScrollReveal>
        ))}
      </div>

      {/* ── Activity placeholder ──────────────────────────────── */}
      <ScrollReveal index={5}>
        <Card padding="spacious">
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[var(--color-text-primary)]">
              Hoạt động gần đây
            </h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border-b border-[var(--color-border)] pb-3 last:border-0 last:pb-0"
                >
                  <div className="h-2 w-2 rounded-full bg-[var(--color-text-muted)]" />
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Chưa có dữ liệu hoạt động. Kết nối backend để bắt đầu.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </ScrollReveal>
    </div>
  );
}

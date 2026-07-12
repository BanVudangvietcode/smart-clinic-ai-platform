import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/toast";
import { QueryProvider } from "@/providers/query-provider";
import { ForceChangePasswordModal } from "@/features/auth/components/force-change-password-modal";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Smart Clinic — Nền tảng quản lý phòng khám",
    template: "%s — Smart Clinic",
  },
  description:
    "Nền tảng quản lý vận hành phòng khám: lịch hẹn, hồ sơ bệnh nhân, và công cụ vận hành.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="ambient-bg min-h-screen antialiased">
        <QueryProvider>
          <ToastProvider>
            {children}
            <ForceChangePasswordModal />
          </ToastProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

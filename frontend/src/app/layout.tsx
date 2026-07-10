import type { Metadata } from "next";
import { ToastProvider } from "@/components/ui/toast";
import { QueryProvider } from "@/providers/query-provider";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Smart Clinic",
  description: "Nền tảng quản lý vận hành phòng khám.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-[#FBFBFA] text-[#2F3437] antialiased [font-family:'SF_Pro_Display','Geist_Sans','Helvetica_Neue',Arial,sans-serif]">
        <QueryProvider>
          <ToastProvider>{children}</ToastProvider>
        </QueryProvider>
      </body>
    </html>
  );
}

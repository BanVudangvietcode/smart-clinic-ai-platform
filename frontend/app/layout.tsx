import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Smart Clinic AI Platform',
    description: 'Frontend Next.js for Smart Clinic AI Platform'
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi">
            <body>{children}</body>
        </html>
    );
}

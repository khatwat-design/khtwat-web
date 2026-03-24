import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'وكالة خطوات | التسويق بالأداء للمتاجر الإلكترونية',
  description: 'انقل مبيعات متجرك من 20,000 إلى 80,000 دولار. نركز على بناء نظام مبيعات مستقر وقابل للتوسع.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${cairo.variable} font-cairo antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

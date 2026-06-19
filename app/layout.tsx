import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Web Kart",
  description: "Marketplace for ready-made web applications",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fff8d6] text-slate-900">
        <header className="sticky top-0 z-50 border-b border-yellow-300/50 bg-[#fff7b0]/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
            <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              {/* <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-500 text-sm font-bold text-slate-900">WK</span> */}
              <img src="/images/WebKart Logo.png" alt="" className="w-20 h-14 rounded"/>
            </Link>
            <nav className="hidden gap-5 text-sm font-medium text-slate-700 md:flex">
              <Link href="/products">Marketplace</Link>
              <Link href="/seller">Seller</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/auth">Login</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-yellow-300/50 bg-[#fff7b0]">
          <div className="mx-auto max-w-7xl px-6 py-6 text-sm text-slate-600 lg:px-8">
            © 2026 Web Kart · Ready-made apps for growing teams
          </div>
        </footer>
      </body>
    </html>
  );
}

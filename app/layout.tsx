import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Providers from "./providers";
import LogoutButton from "@/components/auth/LogoutButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Next Marketplace",
  description: "A marketplace app built with Next.js and TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-100 text-slate-900" suppressHydrationWarning>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <header className="border-b border-slate-200 bg-white">
              <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold text-slate-900">
                  Next Marketplace
                </Link>

                <div className="flex items-center gap-4 text-sm font-medium">
                  <Link href="/" className="text-slate-700 hover:text-slate-900">
                    Home
                  </Link>
                  <Link
                    href="/listings"
                    className="text-slate-700 hover:text-slate-900"
                  >
                    Listings
                  </Link>
                  <Link
                    href="/saved"
                    className="text-slate-700 hover:text-slate-900"
                  >
                    Saved
                  </Link>
                  <LogoutButton />
                </div>
              </nav>
            </header>

            <main className="flex-1 bg-white">{children}</main>

            <footer className="border-t border-slate-200 bg-white">
              <div className="mx-auto max-w-6xl px-6 py-4 text-sm text-slate-500">
                © 2026 Next Marketplace
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
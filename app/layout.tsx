import type { Metadata } from "next";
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
  title: "Affiliate Finder — Programs by category",
  description:
    "Browse affiliate programs by product type. Filter by category, commission, and recurring payouts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-sans antialiased`}
      >
        <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
          <header className="border-b border-ink-200/80 py-6">
            <SiteHeader />
          </header>
          <main className="flex-1 py-8">{children}</main>
          <footer className="border-t border-ink-200/80 py-6 text-sm text-ink-500">
            <p>
              Sample directory for discovery. Commission terms change—verify rates
              on each program&apos;s official site before promoting.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}

function SiteHeader() {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-wide text-brand-dark">
          Affiliate Finder
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
          Find affiliate programs by type
        </h1>
      </div>
      <p className="max-w-md text-sm text-ink-600">
        Filter{" "}
        <span className="font-medium text-ink-800">49</span> curated programs by
        category, commission, and payout model.
      </p>
    </div>
  );
}
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://finvo-web.vercel.app"),
  title: "Finvo — Business Finance Management SaaS Platform",
  description: "Track customers, borrow accounts, payments, expenses, income, and business performance from anywhere with secure cloud backups and automated WhatsApp payment reminders.",
  keywords: ["business finance", "borrow tracking", "ledger account", "expense tracking", "shop ledger", "freelance accounting", "GST invoices"],
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico" }
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Finvo — Business Finance Management SaaS Platform",
    description: "Track customers, borrow accounts, payments, expenses, income, and business performance from anywhere with secure cloud backups.",
    siteName: "Finvo",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Finvo Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Finvo — Business Finance & Ledger Platform",
    description: "Track customers, borrow accounts, payments, and business performance from anywhere.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}


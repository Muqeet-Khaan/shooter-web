import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { readDb } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FITFUEL PAKISTAN | Fuel Your Fitness Goals",
    template: "%s | FITFUEL PAKISTAN",
  },
  description:
    "Helping Pakistan reach fitness goals with trusted whey protein, creatine, mass gainers, and nutrition supplements at transparent PKR prices.",
  keywords: [
    "FitFuel Pakistan",
    "whey protein Pakistan",
    "creatine monohydrate Pakistan",
    "fitness supplements Lahore Karachi Islamabad",
    "mass gainer PKR",
    "plant protein Pakistan",
  ],
  openGraph: {
    title: "FITFUEL PAKISTAN | Fuel Your Fitness Goals",
    description:
      "Trusted protein, creatine, and nutrition supplements delivered across Pakistan with Cash on Delivery, Easypaisa, JazzCash & Bank Transfer.",
    type: "website",
    locale: "en_PK",
    siteName: "FITFUEL PAKISTAN",
    images: ["/images/hero-supplements.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const db = await readDb();
  const isDemoMode = !isSupabaseConfigured();

  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen bg-[#0B0D0C] text-white antialiased">
        <AnalyticsScripts />
        <StoreProvider initialSettings={db.settings} isDemoMode={isDemoMode}>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <WhatsAppWidget />
        </StoreProvider>
      </body>
    </html>
  );
}

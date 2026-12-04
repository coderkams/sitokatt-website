import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SITOKATT LTD | Quality Medical Consumables for Healthcare Nationwide",
  description:
    "Nigeria's trusted partner in medical consumables. Providing quality syringes, gloves, cotton wool, wound care, and hospital essentials to clinics, diagnostic centres, and laboratories nationwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-[#093424] selection:bg-[#D7BA6B]/30 selection:text-[#093424]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

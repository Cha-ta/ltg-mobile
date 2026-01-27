import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import LocalBusinessJsonLd from "@/app/components/LocalBusinessJsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://lunastaxgroup.com"),
  title: "Lunas Tax Group | Tax Preparation in Stockton, CA",
  description:
    "Lunas Tax Group: Tax preparation, Bookkeeping, Payroll, Notary, and ITIN help in Stockton, CA. Call (209) 470-1134 or contact us online. 2087 Grand Canal Blvd #10, Stockton, CA 95207",
  icons: {
    icon: [
      "/favicon.ico",
      { url: "/favicon.ico"}, 
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-neutral-900 text-neutral-900">        <LocalBusinessJsonLd />        {/* Centered “panel” like the comp */}
        <div className="mx-auto min-h-screen w-full bg-white md:shadow-xl">
          <Header />
          <main className="mx-auto max-w-7xl px-4 pb-12 pt-8 md:px-8">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}

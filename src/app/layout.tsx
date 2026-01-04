import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Lunas Tax Group",
  description: "Tax help made simple and straightforward",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-neutral-900 text-neutral-900">
        {/* Centered “panel” like the comp */}
        <div className="mx-auto min-h-screen w-full max-w-5xl bg-white md:shadow-xl">
          <Header />
          <main className="px-4 pb-12 pt-8 md:px-8">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}

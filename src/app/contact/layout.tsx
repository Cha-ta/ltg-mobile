import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Lunas Tax Group | Tax Help in Stockton, CA",
    description:
    "Get in touch with Lunas Tax Group in Stockton, CA. Call (209) 470-1134 or fill out our contact form for tax preparation, bookkeeping, and payroll services.",
    alternates: {
        canonical: "/contact",
    },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
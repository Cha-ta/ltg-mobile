"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import Logo from "@/app/components/Logo";

type NavItem = { label: string; href: string };

export default function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const nav: NavItem[] = useMemo(
        () => [
        { label: "Home", href: "/" },
        { label: "Contact", href: "/contact" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/#services" },
        { label: "FAQ", href: "/#faq" },
        ],
    []
    );

  // Close drawer on route change
    useEffect(() => {
        setOpen(false);
    }, [pathname]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 md:px-8">
        {/* Logo -> Home top */}
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-purple-700" />
          <span className="sr-only">Lunas Tax Group</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {nav.map((item) => (
            <Link
            key={item.label}
            href={item.href}
            className="text-neutral-700 hover:text-neutral-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
        type="button"
        className="inline-flex items-center justify-center rounded-md border border-neutral-200 p-2 md:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <button
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          {/* Panel */}
          <div className="absolute right-0 top-0 h-full w-[80%] max-w-sm bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-3">
              <span className="text-sm font-semibold">Menu</span>
              <button
                type="button"
                className="rounded-md border border-neutral-200 p-2"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-3">
              {nav.map((item) => (
                <Link
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-neutral-800 hover:bg-neutral-100"
                onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

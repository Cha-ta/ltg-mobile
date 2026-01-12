"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Moon, CheckCircle2 } from "lucide-react";


import outsideOffice from "@/assets/outsideOffice.png";
import insideOffice from "@/assets/insideOffice.png";




type Service = { title: string; body: string };
type Faq = { q: string; a: string };

export default function HomePage() {
  // Auto-scroll when arriving with a hash (e.g., from /about -> /#services)
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  const services: Service[] = useMemo(
    () => [
      {
        title: "Tax Preparation",
        body: "Personal and business returns filed with precision and care.",
      },
      {
        title: "Bookkeeping",
        body: "Keep your records clean and organized throughout the year.",
      },
      {
        title: "Payroll",
        body: "Accurate payroll processing that keeps you compliant.",
      },
      {
        title: "Notary Public",
        body: "Convenient notarization at your location.",
      },
      {
        title: "Business Income Taxes",
        body:
          "From filing to planning, we help your business report income correctly and stay tax-ready all year.",
      },
      {
        title: "New/Renewing ITIN Applications",
        body:
          "We guide you through the ITIN process, verify required documents, and prepare your application accurately to meet IRS requirements.",
      },
    ],
    []
  );

  const faqs: Faq[] = useMemo(
    () => [
      {
        q: "How much does tax preparation cost?",
        a: "Pricing depends on the complexity of your return. We discuss fees upfront so there are no surprises. Simple personal returns cost less than business returns with multiple income sources.",
      },
      {
        q: "When should I start preparing for taxes?",
        a: "Starting in January gives us time to organize records and identify deductions before the April deadline. Early preparation also means faster refunds if you’re owed money.",
      },
      {
        q: "Do you offer year-round support?",
        a: "Yes. We help with quarterly estimated taxes, payroll questions, and bookkeeping throughout the year, not just during tax season.",
      },
      {
        q: "What documents should I bring?",
        a: "Bring income statements, receipts, mortgage interest statements, and any records of deductible expenses. We’ll tell you exactly what we need during your first visit.",
      },
      {
        q: "Can you help with business bookkeeping?",
        a: "We handle complete bookkeeping for businesses, from daily transaction entry to monthly financial reports that show your true profitability.",
      },
    ],
    []
  );

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="pt-4">
        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 px-6 py-12 text-center md:px-8 md:py-16">
          <h1 className="mx-auto max-w-md text-4xl font-semibold leading-tight md:text-5xl text-neutral-900">
            Lunas Tax <br /> Group
          </h1>
          <p className="mx-auto mt-4 max-w-xs text-lg text-neutral-700">
            Tax help made <br /> simple and <br /> straightforward
          </p>

          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-purple-600 bg-white px-6 py-2.5 text-sm font-medium text-purple-600 transition-all hover:bg-purple-100 active:scale-95"
            >
              Contact Us
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center rounded-lg bg-purple-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-purple-700 active:scale-95"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Trust strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-center text-sm text-neutral-600 md:gap-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span>IRS-compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span>Secure docs</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <span>Fast turnaround</span>
          </div>
        </div>
      </section>

      {/* Panel Image Double */}
      <section className="space-y-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="overflow-hidden rounded-md border border-neutral-200">
            <Image
              src={outsideOffice}
              alt="Outside view of office"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-md border border-neutral-200">
            <Image
              src={insideOffice}
              alt="Inside view of office"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* What we offer / Services */}
      <section id="services" className="scroll-mt-24">
        <h2 className="text-xl font-semibold">What we offer</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Everything you need for tax and accounting peace of mind.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.title} className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-purple-200 hover:translate-y-[-2px]">
              <div className="flex gap-3">
                <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-purple-100 group-hover:bg-purple-100">
                  <Moon className="h-5 w-5" style={{ color: "#6B2A92" }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-neutral-900">{s.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600">{s.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FaqAccordion faqs={faqs} />
    </div>
  );
}

function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24">
      <h2 className="text-xl font-semibold">Frequently Asked Questions</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Answers to questions we hear most often from clients
      </p>

      <div className="mt-6 space-y-3">
        {faqs.map((f, idx) => {
          const open = openIndex === idx;
          return (
            <div key={f.q} className="group rounded-2xl border border-neutral-200 bg-white shadow-sm transition-all hover:shadow-md hover:border-purple-200">
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-purple-90/30"
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : idx)}
              >
                <span className="font-semibold text-neutral-900">{f.q}</span>
                <span className="text-lg leading-none text-neutral-500 transition-colors group-hover:text-purple-600">
                  {open ? "−" : "+"}
                </span>
              </button>
              {open && (
                <div className="border-t border-neutral-100 px-5 py-4 text-sm text-neutral-600">{f.a}</div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

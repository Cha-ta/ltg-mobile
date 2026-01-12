import Link from "next/link";
import { Instagram } from "lucide-react";

import Logo from "@/app/components/Logo";


const yelpUrl =
  "https://www.yelp.com/biz/lunas-group-stockton?osq=Lunas+Tax+Group&override_cta=Ask+for+information";
const igUrl = "https://www.instagram.com/lunastaxgroup/";
const mailto = "mailto:Lunasgroup1@gmail.com";
const tel = "tel:+12094701134";
const reviewUrl = 
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Lunas Tax Group")}`;


export default function Footer() {

  return (
    <footer className="bg-[#3E2A48] px-4 py-8 md:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-purple-300" />
            <span className="sr-only">Lunas Tax Group</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
            href={yelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white/60 px-3 py-2 text-sm text-white/80 transition-all hover:bg-white/10 hover:text-white"
            >
            Yelp
            </a>
            <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-white/60 p-2 text-white/80 transition-all hover:bg-white/10 hover:text-white"
            aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="text-sm font-semibold text-white">Services</div>
            <ul className="mt-2 space-y-1 text-sm text-white/70">
            <li>Tax Prep</li>
            <li>Bookkeeping</li>
            <li>Payroll</li>
            <li>Notary</li>
            <li>ITIN Help</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Company</div>
            <ul className="mt-2 space-y-1 text-sm text-white/70">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
                >
                  Reviews
                </a>
              </li>
              <li>
                <a
                href={reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
                >
                  Location
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Connect</div>
            <ul className="mt-2 space-y-1 text-sm text-white/70">
              <li>
                <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                href={yelpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
                >
                  Yelp
                </a>
              </li>
              <li>
                <a href={mailto} className="transition-colors hover:text-white">
                Email Us
                </a>
              </li>
              <li>
                <a href={tel} className="transition-colors hover:text-white">
                Call Now
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

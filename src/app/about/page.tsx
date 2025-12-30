/* About page
  Figma export for node 7:9238 failed due to a Figma MCP rate-limit.
  This is a clean, production-usable scaffold matching the same header/hero/footer patterns used above.
  Replace copy/images with the exact About content from your Figma.
*/import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      <header className="border-b border-[#d9d9d9] p-6 flex items-center justify-between">
        <div className="h-12 w-12 rounded bg-[#f5f5f5]" />
        <nav className="flex gap-2 text-[16px]">
        <Link href="/contact">Contact</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/faq">FAQ</Link>
        </nav>
      </header>

      <main>
        <section className="bg-[#f5f5f5] px-6 py-24 text-center">
          <h1 className="text-[48px] leading-[1.2] tracking-[-0.96px] font-bold text-[#1e1e1e]">About Us</h1>
          <p className="mt-2 text-[32px] leading-[1.2] text-[#5a5a5a]">
            {/* Replace with your Figma subtitle */}
            Learn about Lunas Tax Group and how we support our clients year-round.
          </p>
        </section>

        <section className="px-6 py-12 space-y-6">
          <h2 className="text-[24px] tracking-[-0.48px] font-semibold text-[#1e1e1e]">Our Mission</h2>
          <p className="text-[16px] leading-[1.4] text-[#757575]">
            {/* Replace with your Figma body copy */}
            We provide straightforward tax preparation and accounting services with clear communication and practical guidance.
          </p>

          <h2 className="text-[24px] tracking-[-0.48px] font-semibold text-[#1e1e1e]">Why Clients Choose Us</h2>
          <ul className="list-disc pl-6 text-[16px] leading-[1.4] text-[#757575] space-y-2">
            <li>Transparent fees and expectations</li>
            <li>Year-round support beyond tax season</li>
            <li>Services for individuals and small businesses</li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-[#d9d9d9] p-8">
        <div className="flex items-center justify-between">
          <div className="h-12 w-12 rounded bg-[#f5f5f5]" />
          <div className="h-6 w-24 rounded bg-[#f5f5f5]" />
        </div>
        <div className="mt-6 grid gap-6">
          <div>
            <div className="font-bold text-[#1e1e1e]">Services</div>
            <div className="text-[#1e1e1e]">Tax Prep</div>
            <div className="text-[#1e1e1e]">Bookkeeping</div>
            <div className="text-[#1e1e1e]">Payroll</div>
            <div className="text-[#1e1e1e]">Notary</div>
            <div className="text-[#1e1e1e]">ITIN Help</div>
          </div>
          <div>
            <div className="font-bold text-[#1e1e1e]">Company</div>
            <div className="text-[#1e1e1e]">About</div>
            <div className="text-[#1e1e1e]">FAQ</div>
            <div className="text-[#1e1e1e]">Reviews</div>
            <div className="text-[#1e1e1e]">Location</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

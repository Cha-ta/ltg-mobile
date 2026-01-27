import Image from 'next/image';
import {StaticImageData} from 'next/image';
import type { Metadata } from "next";


import about from "@/assets/about.png";
import whatSetsUsApart from "@/assets/whatSetsUsApart.png";
import weListen from "@/assets/weListen.png";
import quickAnswers from "@/assets/quickAnswers.png";
import expertiseYouCanTrust from "@/assets/expertiseYouCanTrust.png";
import success from "@/assets/success.png";
import beatriz from "@/assets/beatriz.png";
import obdulia from "@/assets/obdulia.jpg";
import yngrid from "@/assets/yngrid.png";



type TeamMember = {image: StaticImageData; name: string; bio: string };
type ValueProp = { image: StaticImageData; title: string; body: string };


export const metadata: Metadata = {
  title: "About Lunas Tax Group | Meet Our Tax Experts in Stockton",
  description:
    "Learn about Lunas Tax Group's mission to provide trusted tax and accounting services to Stockton, CA. Meet our team and our commitment to your financial success.",
  alternates: {
    canonical: "/about",
  },
};


export default function AboutPage() {
  const team: TeamMember[] = [
    {
      image: beatriz,
      name: "Beatriz Salazar, Founder & CEO",
      bio: "Bio for this team member.",
    },
    {
      image: yngrid,
      name: "Yngrid Castro, Partner ",
      bio: "Bio for this team member.",
    },
    {
      image: obdulia,
      name: "Obdulia Melendez, Office Coordinator",
      bio: "I enjoy working in an office, learning every day, collaborating with my team, and spending quality time with my family and friends.",
    },
  ];

  const props: ValueProp[] = [
    {
      image: whatSetsUsApart,
      title: "What sets us apart",
      body: "Local, detail-focused service, real advice, clear pricing, and no rushing you out the door.",
    },
    {
      image: weListen,
      title: "We hear what you actually need",
      body: "Your tax situation isn’t one-size-fits-all. We tailor the plan to your goals and timeline.",
    },
    {
      image: quickAnswers,
      title: "Quick answers when you need them",
      body: "Call, text, or email—we’re easy to reach and don’t leave you waiting for days.",
    },
    {
      image: expertiseYouCanTrust,
      title: "Expertise you can trust",
      body: "We stay current on tax rules and apply them carefully, so your return is done right.",
    },
    {
      image: success,
      title: "Your success is our mission",
      body: "We don’t just file, we help you plan, stay organized, and keep more of what you earn.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="pt-4 text-center">
        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 px-6 py-12 text-center md:px-8 md:py-16">
        <h1 className="mx-auto max-w-md text-4xl font-semibold leading-tight md:text-5xl text-purple-800">
          Over a decade <br />
          of serving this <br />
          community
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-lg text-neutral-600">
          Since 2010, Lunas Tax Group has been the accounting partner our neighbors trust.
          We&apos;ve built our reputation on reliability, expertise, and a genuine
          commitment to the people we serve.
        </p>
        </div>
      </section>

      {/* About the Business (text + image = one section) */}
      <section className="space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-lg font-semibold text-purple-800 font-semibold">About the Business</h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6 text-sm text-neutral-700">

            <div className="text-center">
              <h2 className="text-sm font-semibold text-purple-900">Specialties</h2>
            </div>
            
            <p className="leading-relaxed text-neutral-700">
              Lunas Tax Group specializes in providing our clients with quality and dependable
              services that assist our clients financial needs. Ranging from tax preparation
              to payroll we are here to help our clients feel financially secure,
              knowledgeable, and aware. We also specialize in listening to our clients needs
              and requests as well as providing them with prompt solutions to their concerns.
            </p>

            <div className="space-y-2 text-center">
              <h2 className="text-sm font-semibold text-purple-900">History</h2>
            </div>

            <p className="leading-relaxed text-neutral-700">
              Established in 2010. Lunas Tax Group has been in business for over 10 years. We
              take pride in serving and equipping our community with dependable and quality
              Accounting Services which include Personal and Business Tax Preparation,
              Bookkeeping, Payroll, as well as Notary Public among
              other additional services. We invite you to stop by our warm and friendly
              office to become acquainted with us and discuss your needs and concerns.
            </p>
          </div>

          <div className="overflow-hidden rounded-md border border-neutral-200">
            <Image
              src={about}
              alt="About the business"
              width={1200}
              height={1200}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Meet the team */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Meet the team</h2>
          <p className="text-sm text-neutral-600">
            The faces behind your financial confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {team.map((m, idx) => (
            <div key={idx} className="rounded-md border border-neutral-200">
              <div className="overflow-hidden border-b border-neutral-200">
                <Image
                  src={m.image}
                  alt={m.name}
                  width={1200}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{m.name}</h3>
                <p className="mt-2 text-sm text-neutral-600">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What sets us apart */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {props.map((p) => (
            <div key={p.title} className="flex gap-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-neutral-200">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-600">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

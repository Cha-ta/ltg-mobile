import Image from 'next/image';
import about from "@/assets/about.png";
import beatriz from "@/assets/beatriz.png";
import whatSetsUsApart from "@/assets/whatSetsUsApart.png";
import weListen from "@/assets/weListen.png";
import quickAnswers from "@/assets/quickAnswers.png";
import expertiseYouCanTrust from "@/assets/expertiseYouCanTrust.png";
import success from "@/assets/success.png";



type TeamMember = { name: string; bio: string };
type ValueProp = { title: string; body: string };

export default function AboutPage() {
  const team: TeamMember[] = [
    {
      name: "PLACEHOLDER NAME — replace with real name",
      bio: "PLACEHOLDER TEXT — replace this with a short bio for this team member.",
    },
    {
      name: "PLACEHOLDER NAME — replace with real name",
      bio: "PLACEHOLDER TEXT — replace this with a short bio for this team member.",
    },
    {
      name: "PLACEHOLDER NAME — replace with real name",
      bio: "PLACEHOLDER TEXT — replace this with a short bio for this team member.",
    },
  ];

  const props: ValueProp[] = [
    {
      title: "What sets us apart",
      body: "PLACEHOLDER TEXT — replace this paragraph with your differentiator.",
    },
    {
      title: "We hear what you actually need",
      body: "PLACEHOLDER TEXT — replace this paragraph with your differentiator.",
    },
    {
      title: "Quick answers when you need them",
      body: "PLACEHOLDER TEXT — replace this paragraph with your differentiator.",
    },
    {
      title: "Expertise you can trust",
      body: "PLACEHOLDER TEXT — replace this paragraph with your differentiator.",
    },
    {
      title: "Your success is our mission",
      body: "PLACEHOLDER TEXT — replace this paragraph with your differentiator.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="pt-4 text-center">
        <h1 className="mx-auto max-w-md text-4xl font-semibold leading-tight md:text-5xl">
          Over a decade <br />
          of serving this <br />
          community
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-lg text-neutral-600">
          Since 2010, Lunas Group has been the accounting partner our neighbors trust.
          We&apos;ve built our reputation on reliability, expertise, and a genuine
          commitment to the people we serve.
        </p>
      </section>

      {/* About the Business (text + image = one section) */}
      <section className="space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-lg font-semibold">About the Business</h2>
          <p className="text-sm text-neutral-600">Specialties</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
          <div className="space-y-6 text-sm text-neutral-700">
            <p className="leading-relaxed text-neutral-700">
              Lunas Group specializes in providing our clients with quality and dependable
              services that assist our clients financial needs. Ranging from tax preparation
              to payroll we are here to help our clients feel financially secure,
              knowledgeable, and aware. We also specialize in listening to our clients needs
              and requests as well as providing them with prompt solutions to their concerns.
            </p>

            <div className="space-y-2 text-center">
              <h3 className="text-sm font-semibold text-neutral-900">History</h3>
            </div>

            <p className="leading-relaxed text-neutral-700">
              Established in 2010. Lunas Group has been in business for over 10 years. We
              take pride in serving and equipping our community with dependable and quality
              Accounting Services which include Personal and Business Tax Preparation,
              Bookkeeping, Payroll, as well as Notary Public and Insurance Services among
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
                  src={beatriz}
                  alt="Beatriz, the founder of Lunas Group"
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
                  src={whatSetsUsApart} 
                  alt="PLACEHOLDER IMAGE — replace with icon/image"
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

import Image from "next/image";
import Link from "next/link";
import ContactCta from "@/components/ContactCta";
import PageIntro from "@/components/PageIntro";
import Skills from "@/components/Skills";
import { site } from "@/lib/site";

export const metadata = {
  title: "About | Bivek Yadav",
  description:
    "Learn about Bivek Yadav — a DevOps engineer focused on cloud infrastructure, automation, reliable delivery, and full-stack development.",
};

const facts = [
  { label: "Based in", value: site.location },
  { label: "Focus", value: "DevOps · Cloud · Full-stack" },
  { label: "Availability", value: site.availability },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
];

const principles = [
  {
    number: "01",
    title: "Write it clean.",
    text: "I care about clear, maintainable code — in the application and in the infrastructure that runs it.",
  },
  {
    number: "02",
    title: "Automate the path.",
    text: "Repeatable delivery beats manual effort. I use automation to make shipping safer, calmer, and easier to trust.",
  },
  {
    number: "03",
    title: "Build for reality.",
    text: "A system is only useful when it holds up outside localhost. I design for reliability in the real world.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageIntro
        index="02"
        label="About"
        title={
          <>
            Engineer by craft.
            <span className="block italic text-accent">Systems by design.</span>
          </>
        }
        description="A little about the person behind the projects, pipelines, and notes."
      />

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[470px] lg:mx-0">
              <div
                className="absolute -left-4 -top-4 h-full w-full rounded-[32px] border border-ink/15"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border border-ink/10 bg-paper-soft shadow-card">
                <Image
                  src="/bivek-portrait.jpg"
                  alt="Bivek Yadav"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-2xl bg-paper/95 px-4 py-3 shadow-card backdrop-blur">
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-muted">
                      Bivek Yadav
                    </p>
                    <p className="mt-0.5 font-display text-2xl leading-none">
                      DevOps Engineer
                    </p>
                  </div>
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ink text-sm text-paper" aria-hidden="true">
                    ✳
                  </span>
                </div>
              </div>
            </div>

            <dl className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[7.5rem_1fr] gap-4 py-4"
                >
                  <dt className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-bold leading-6 text-ink">
                    {fact.href ? (
                      <a
                        href={fact.href}
                        className="break-all transition-colors hover:text-accent"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7 lg:pl-6 xl:pl-10">
            <p className="eyebrow">Profile</p>
            <p className="display mt-5 text-[clamp(2.1rem,3.7vw,3.55rem)] leading-[1.08]">
              I work where application development meets infrastructure —
              building software and the systems that carry it to production.
            </p>

            <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-muted">
              <p>
                My core focus is cloud infrastructure, automation, and reliable
                delivery. I also build full-stack applications using
                TypeScript, Go, React, Docker, Kubernetes, and AWS.
              </p>
              <p>
                I care about clean code, smooth deployments, and systems that
                actually work in the real world. To me, good engineering is
                not only about making something work today, but making it
                dependable tomorrow.
              </p>
            </div>

            <div className="mt-12 max-w-2xl">
              <p className="eyebrow">How I work</p>
              <div className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                {principles.map((principle) => (
                  <div
                    key={principle.number}
                    className="grid gap-3 py-6 sm:grid-cols-[3rem_11.5rem_1fr] sm:gap-5"
                  >
                    <span className="pt-1 font-mono text-[11px] font-bold text-accent">
                      {principle.number}
                    </span>
                    <h2 className="display text-2xl leading-tight sm:text-[1.7rem]">
                      {principle.title}
                    </h2>
                    <p className="text-sm leading-7 text-muted">
                      {principle.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/project" className="btn btn-dark">
                See my work
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Get in touch
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Skills />
      <ContactCta />
    </main>
  );
}

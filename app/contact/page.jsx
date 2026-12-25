import Link from "next/link";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import PageIntro from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact | Bivek Yadav",
  description:
    "Get in touch with Bivek Yadav about projects, DevOps, cloud infrastructure, or full-stack development.",
};

const contactDetails = [
  {
    icon: FaEnvelope,
    label: "Email",
    value: site.email,
    link: `mailto:${site.email}`,
    external: false,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "@imbivek08",
    link: site.github,
    external: true,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Bivek Yadav",
    link: site.linkedin,
    external: true,
  },
];

const details = [
  { label: "Availability", value: site.availability },
  { label: "Working hours", value: site.hours },
  { label: "Based in", value: site.location },
  { label: "Focus", value: "DevOps · Cloud · Full-stack" },
];

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        index="05"
        label="Contact"
        title={
          <>
            Let’s make something
            <span className="block italic text-accent">reliable.</span>
          </>
        }
        description="I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out."
      />

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="on-dark relative overflow-hidden rounded-[32px] bg-ink p-7 text-paper sm:p-10 lg:col-span-7 lg:p-12">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-paper/5"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <p className="eyebrow">Start a conversation</p>
              <h2 className="display mt-5 text-[clamp(2.6rem,4.8vw,4.6rem)]">
                Tell me what you’re{" "}
                <span className="italic text-accent">building.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-paper/60">
                Whether you have a project in mind or just want to chat about
                technology, infrastructure, or a tricky problem, I’d love to
                hear from you.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href={`mailto:${site.email}`}
                  className="btn bg-accent text-ink hover:bg-paper"
                >
                  Send an email
                  <span aria-hidden="true">↗</span>
                </Link>
                <span className="text-sm text-paper/50">
                  Opens in your mail app
                </span>
              </div>

              <dl className="relative mt-12 grid gap-x-8 gap-y-6 border-t border-paper/10 pt-8 sm:grid-cols-2">
                {details.map((detail) => (
                  <div key={detail.label}>
                    <dt className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-paper/40">
                      {detail.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-bold text-paper/85">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-[28px] border border-ink/10 bg-white/45 p-6 sm:p-8">
              <p className="eyebrow">Direct links</p>
              <div className="mt-5 divide-y divide-ink/10">
                {contactDetails.map((contact) => {
                  const IconComponent = contact.icon;

                  return (
                    <Link
                      key={contact.label}
                      href={contact.link}
                      target={contact.external ? "_blank" : undefined}
                      rel={contact.external ? "noreferrer" : undefined}
                      className="group flex items-center gap-4 py-5 first:pt-1 last:pb-1"
                    >
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                        <IconComponent size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[9px] font-extrabold uppercase tracking-[0.18em] text-muted">
                          {contact.label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-bold text-ink">
                          {contact.value}
                        </span>
                      </span>
                      <span
                        className="text-lg text-ink/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[28px] bg-lime p-6 sm:p-8">
              <span
                className="display pointer-events-none absolute -bottom-10 -right-2 select-none text-[11rem] leading-none text-ink/[0.06]"
                aria-hidden="true"
              >
                BY
              </span>
              <div className="relative">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink/55">
                  Currently
                </p>
                <p className="display mt-3 text-4xl leading-[1.02] sm:text-[2.6rem]">
                  Available for freelance work.
                </p>
                <p className="mt-4 text-sm leading-7 text-ink/70">
                  Have a project, role, or idea in mind? The fastest way to
                  reach me is by email.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-6 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:text-ink/70"
                >
                  Email me <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

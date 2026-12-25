import Link from "next/link";
import { site } from "@/lib/site";

export default function ContactCta() {
  return (
    <section className="shell py-16 sm:py-20 lg:py-24">
      <div className="relative overflow-hidden rounded-[32px] bg-accent text-ink">
        <div
          className="pointer-events-none absolute -right-24 -top-32 h-[26rem] w-[26rem] rounded-full border-[54px] border-ink/5"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-lime/50 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:p-14">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ink/60">
              Have something in mind?
            </p>
            <h2 className="display mt-5 text-[clamp(2.85rem,6vw,5.4rem)]">
              Let’s build something{" "}
              <span className="italic">reliable.</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-7 text-ink/75">
              I’m always open to discussing new projects, creative ideas, or
              opportunities. Tell me what you’re building and let’s see how I
              can help.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href={`mailto:${site.email}`}
                className="btn bg-ink text-paper hover:bg-paper hover:text-ink"
              >
                Send an email
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/30 px-5 py-3 text-sm font-extrabold transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                More ways to connect
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

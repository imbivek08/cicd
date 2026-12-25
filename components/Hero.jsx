import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="shell grid gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <p className="eyebrow reveal-up">
            Bivek Yadav · DevOps engineer
          </p>

          <h1 className="display reveal-up delay-1 mt-6 text-[clamp(3.15rem,8.2vw,6.75rem)]">
            I build systems
            <span className="block italic text-accent">that stay up.</span>
          </h1>

          <p className="reveal-up delay-2 mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            I’m a DevOps engineer focused on cloud infrastructure, automation,
            and reliable delivery. I also build full-stack applications with
            TypeScript, Go, React, Docker, Kubernetes, and AWS — with an eye
            for clean code and systems that work in the real world.
          </p>

          <div className="reveal-up delay-3 mt-9 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="btn btn-dark">
              Explore my work
              <span aria-hidden="true">↓</span>
            </Link>
            <Link href="/contact" className="btn btn-outline">
              Get in touch
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="reveal-up delay-4 mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </span>
            <Link
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              GitHub ↗
            </Link>
            <Link
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </Link>
          </div>
        </div>

        <div className="reveal-up delay-2 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[430px] lg:mr-0">
            <div
              className="absolute -right-4 -top-4 h-full w-full rounded-[32px] border border-ink/15"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[30px] border border-ink/10 bg-paper-soft shadow-card">
              <Image
                src="/bivek-portrait.jpg"
                alt="Portrait of Bivek Yadav"
                fill
                priority
                sizes="(min-width: 1024px) 38vw, 90vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/75 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute left-5 top-5 rounded-full border border-ink/10 bg-paper/90 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink backdrop-blur">
                Based in {site.location}
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-2xl bg-paper/95 p-4 text-ink shadow-card backdrop-blur">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-muted">
                    Hello, I’m
                  </p>
                  <p className="mt-1 font-display text-3xl leading-none">
                    Bivek Yadav
                  </p>
                </div>
                <Link
                  href="/about"
                  aria-label="More about Bivek Yadav"
                  className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-ink text-paper transition-colors hover:bg-accent hover:text-ink"
                >
                  ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

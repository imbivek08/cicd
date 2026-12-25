import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

const tones = {
  4: {
    background: "bg-accent",
    label: "Code → Build → Deploy",
    image: "/image.png",
    windowTitle: "blog-platform",
  },
  2: {
    background: "bg-lime",
    label: "Auction-style game",
  },
  1: {
    background: "bg-[#b8dcff]",
    label: "Commerce storefront",
    image: "/eDokan.png",
    windowTitle: "edokan-store",
  },
  3: {
    background: "bg-[#ddcfff]",
    label: "Quiz & exam prep",
  },
};

function ProjectVisual({ item, featured = false }) {
  const tone = tones[item.id] || {
    background: "bg-paper-soft",
    label: "Project",
  };
  const frameClass = featured
    ? "absolute inset-0 overflow-hidden"
    : "relative aspect-[4/3] min-h-[280px] overflow-hidden";

  return (
    <div
      className={`${frameClass} ${tone.background}`}
      aria-hidden="true"
    >
      <div className="visual-grid absolute inset-0 opacity-70" />

      {tone.image && (
        <>
          <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full bg-ink px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-paper sm:left-5 sm:top-5">
            {tone.label}
          </span>
          <div className="absolute bottom-0 left-[8%] right-[6%] top-[18%] rotate-[-1.5deg] overflow-hidden rounded-t-[18px] border-[5px] border-b-0 border-ink bg-paper shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:rotate-0">
            <div className="flex h-8 items-center gap-1.5 border-b-2 border-ink bg-paper px-3">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="h-2 w-2 rounded-full bg-[#f2c14e]" />
              <span className="h-2 w-2 rounded-full bg-[#66b56f]" />
              <span className="ml-2 truncate font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-muted">
                {tone.windowTitle}
              </span>
            </div>
            <div className="relative h-[calc(100%-2rem)] bg-paper-soft">
              <Image
                src={tone.image}
                alt=""
                fill
                sizes={
                  featured
                    ? "(min-width: 1024px) 58vw, 100vw"
                    : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                }
                className="object-cover object-top"
              />
            </div>
          </div>
        </>
      )}

      {item.id === 2 && (
        <div className="absolute inset-0">
          <span
            className="display pointer-events-none absolute -bottom-10 right-3 select-none text-[11rem] leading-none text-ink/10"
            aria-hidden="true"
          >
            01
          </span>
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-ink px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-paper sm:left-5 sm:top-5">
            {tone.label}
          </span>
          <div className="absolute inset-x-0 bottom-6 flex justify-center px-4 sm:bottom-8">
            <div className="flex h-36 w-36 rotate-[-8deg] flex-col items-center justify-center rounded-full border-2 border-ink bg-paper/90 text-center shadow-card transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105">
              <span className="text-[8px] font-extrabold uppercase tracking-[0.2em] text-muted">
                Build your squad
              </span>
              <span className="display mt-1 text-4xl leading-none">Game X</span>
              <span className="mt-2 text-[8px] font-extrabold uppercase tracking-[0.2em] text-muted">
                Live bidding
              </span>
            </div>
          </div>
        </div>
      )}

      {item.id === 3 && (
        <div className="absolute inset-0">
          <div className="absolute inset-x-0 bottom-4 flex justify-center px-6 sm:bottom-6">
            <div className="w-full max-w-[270px] rotate-[1.5deg] rounded-2xl border border-ink/10 bg-paper p-3.5 shadow-card transition-transform duration-500 group-hover:rotate-0 group-hover:-translate-y-1">
              <div className="flex items-center justify-between text-[8px] font-extrabold uppercase tracking-[0.16em] text-muted">
                <span>Practice question</span>
                <span>01 / 10</span>
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="h-2 w-4/5 rounded-full bg-ink/15" />
                <div className="h-2 w-3/5 rounded-full bg-ink/10" />
              </div>
              <div className="mt-3 space-y-1.5">
                {["A", "B", "C", "D"].map((option, optionIndex) => (
                  <div
                    key={option}
                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${
                      optionIndex === 1
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/10 bg-paper-soft/60 text-ink/60"
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-extrabold ${
                        optionIndex === 1
                          ? "bg-accent text-ink"
                          : "bg-ink/5 text-ink/60"
                      }`}
                    >
                      {option}
                    </span>
                    <span
                      className={`h-1.5 flex-1 rounded-full ${
                        optionIndex === 1 ? "bg-paper/30" : "bg-ink/10"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({ props: item, index, featured = false }) {
  const tone = tones[item.id] || {};
  const hasLive = Boolean(item.liveUrl && item.liveUrl !== "#");
  const technologies = item.tech || [];
  const indexLabel = `${String(index + 1).padStart(2, "0")} / 04`;

  if (featured) {
    return (
      <article className="on-dark group overflow-hidden rounded-[32px] bg-ink text-paper shadow-card">
        <div className="grid lg:grid-cols-12">
          <div className="relative order-1 min-h-[320px] sm:min-h-[420px] lg:order-2 lg:col-span-7 lg:min-h-[540px]">
            <ProjectVisual item={item} featured />
          </div>

          <div className="order-2 flex flex-col p-7 sm:p-9 lg:order-1 lg:col-span-5 lg:p-10 xl:p-12">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">Featured project</p>
              <span className="font-mono text-[11px] text-paper/40">
                {indexLabel}
              </span>
            </div>

            <h3 className="display mt-8 text-5xl transition-colors duration-300 group-hover:text-accent sm:text-6xl xl:text-7xl">
              {item.name}
            </h3>

            <p className="mt-6 max-w-md text-base leading-8 text-paper/65">
              {item.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={`${item.id}-${technology}`}
                  className="rounded-full border border-paper/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-paper/70"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
              <Link
                href={item.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn bg-paper text-ink hover:bg-accent"
              >
                <FaGithub size={16} />
                View source
              </Link>
              {hasLive && (
                <Link
                  href={item.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn border border-paper/20 text-paper hover:border-paper hover:bg-paper hover:text-ink"
                >
                  Live demo <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-white/45 shadow-[0_18px_50px_-34px_rgba(20,20,18,0.35)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="p-3 pb-0">
        <div className="overflow-hidden rounded-[20px]">
          <ProjectVisual item={item} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="flex items-center justify-between gap-4">
          <span className="whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
            Project {String(index + 1).padStart(2, "0")}
          </span>
          <span className="whitespace-nowrap text-right text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
            {tone.label}
          </span>
        </div>

        <h3 className="display mt-4 text-4xl transition-colors duration-300 group-hover:text-accent">
          {item.name}
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-1.5">
            {technologies.map((technology) => (
              <span
                key={`${item.id}-${technology}`}
                className="rounded-full bg-ink/5 px-2.5 py-1 text-[10px] font-bold text-ink/65"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
            <Link
              href={item.codeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
            >
              <FaGithub size={15} />
              Source
            </Link>
            {hasLive && (
              <Link
                href={item.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
              >
                Live demo <span aria-hidden="true">↗</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

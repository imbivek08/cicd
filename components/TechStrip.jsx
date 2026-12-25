const technologies = [
  "AWS",
  "Kubernetes",
  "Docker",
  "Terraform",
  "GitHub Actions",
  "Linux",
  "TypeScript",
  "Go",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
];

function MarqueeGroup() {
  return (
    <div className="marquee-group">
      {technologies.map((technology) => (
        <span
          key={technology}
          className="flex items-center whitespace-nowrap px-8 py-4 text-[11px] font-extrabold uppercase tracking-[0.22em] text-paper/80"
        >
          {technology}
          <span className="ml-8 text-accent" aria-hidden="true">
            ✳
          </span>
        </span>
      ))}
    </div>
  );
}

export default function TechStrip() {
  return (
    <section
      aria-label="Technologies I work with"
      className="overflow-hidden border-y border-ink/10 bg-ink text-paper"
    >
      <div className="marquee-track" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </section>
  );
}

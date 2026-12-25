import Link from "next/link";
import { project } from "@/data";
import ProjectCard from "./ProjectCard";

export default function Projects({ showHeading = true }) {
  const [featured, ...rest] = project;

  return (
    <section
      id="projects"
      className={`shell ${
        showHeading ? "py-20 lg:py-28" : "pb-20 pt-2 lg:pb-28 lg:pt-4"
      }`}
    >
      {showHeading && (
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">Selected work</p>
            <h2 className="display mt-5 text-[clamp(2.9rem,5.8vw,5.25rem)]">
              Built to ship.
              <span className="block italic text-accent">Built to last.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-muted lg:col-span-4 lg:pb-2">
            A selection of projects where infrastructure, automation, and
            application development meet.
          </p>
        </div>
      )}

      <div className="mt-12 space-y-6 lg:mt-16">
        {featured && <ProjectCard props={featured} index={0} featured />}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((item, index) => (
            <ProjectCard key={item.id} props={item} index={index + 1} />
          ))}
        </div>
      </div>

      {showHeading && (
        <div className="mt-10 flex justify-end">
          <Link href="/project" className="text-link">
            View project index
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </section>
  );
}

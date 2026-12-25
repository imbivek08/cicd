import { RiNodejsLine } from "react-icons/ri";
import { SiExpress, SiNextdotjs } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { DiMongodb } from "react-icons/di";
import { FaGitAlt } from "react-icons/fa";
import { SiKubernetes } from "react-icons/si";
import { FaDocker } from "react-icons/fa6";
import { FaAws } from "react-icons/fa";
import { FcLinux } from "react-icons/fc";
import { SiTailwindcss } from "react-icons/si";
import { DiPostgresql } from "react-icons/di";
import { SiGo } from "react-icons/si";

const skillsData = [
  { name: "Node.js", icon: RiNodejsLine, color: "#68A063", category: "Backend" },
  { name: "Express", icon: SiExpress, color: "#ffffff", category: "Backend" },
  { name: "Go", icon: SiGo, color: "#00ADD8", category: "Backend" },
  { name: "React", icon: FaReact, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff", category: "Frontend" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", category: "Frontend" },
  { name: "MongoDB", icon: DiMongodb, color: "#13AA52", category: "Database" },
  { name: "PostgreSQL", icon: DiPostgresql, color: "#336791", category: "Database" },
  { name: "Docker", icon: FaDocker, color: "#2496ED", category: "DevOps" },
  { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5", category: "DevOps" },
  { name: "AWS", icon: FaAws, color: "#FF9900", category: "DevOps" },
  { name: "Git", icon: FaGitAlt, color: "#F64D27", category: "Tools" },
  { name: "Linux", icon: FcLinux, color: "#FCC624", category: "Tools" },
];

const categories = ["Frontend", "Backend", "Database", "DevOps", "Tools"];

export default function Skills() {
  return (
    <section
      id="skills"
      className="on-dark relative overflow-hidden bg-ink text-paper"
    >
      <span
        className="display pointer-events-none absolute -bottom-16 right-[-2rem] select-none text-[15rem] leading-none text-paper/[0.025] lg:text-[22rem]"
        aria-hidden="true"
      >
        STACK
      </span>

      <div className="shell relative py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">Capabilities</p>
            <h2 className="display mt-5 text-[clamp(2.9rem,5.2vw,4.85rem)]">
              Tools I use to{" "}
              <span className="italic text-accent">make it real.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-8 text-paper/60">
              I build with modern tooling across frontend, backend, databases,
              and cloud infrastructure.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-paper/15">
              {categories.map((category, index) => {
                const categorySkills = skillsData.filter(
                  (skill) => skill.category === category
                );

                return (
                  <div
                    key={category}
                    className="grid gap-4 border-b border-paper/15 py-6 sm:grid-cols-[8.5rem_1fr] sm:items-start sm:gap-6 lg:py-7"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-accent">
                        0{index + 1}
                      </span>
                      <h3 className="text-sm font-extrabold uppercase tracking-[0.16em]">
                        {category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {categorySkills.map((skill) => {
                        const IconComponent = skill.icon;
                        const iconColor =
                          skill.color.toLowerCase() === "#ffffff"
                            ? "currentColor"
                            : skill.color;

                        return (
                          <div
                            key={`${category}-${skill.name}`}
                            className="group flex items-center gap-2.5 rounded-full border border-paper/15 bg-paper/[0.04] py-2 pl-2.5 pr-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-paper/[0.08]"
                          >
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper/10 text-paper">
                              <IconComponent size={15} color={iconColor} />
                            </span>
                            <span className="text-xs font-bold text-paper/80 transition-colors group-hover:text-paper">
                              {skill.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

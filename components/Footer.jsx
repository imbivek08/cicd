import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { navLinks, site } from "@/lib/site";

const focusAreas = [
  "Cloud infrastructure",
  "Automation & CI/CD",
  "Reliable delivery",
  "Full-stack development",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-[11px] font-extrabold tracking-tight text-ink">
                BY
              </span>
              <span className="font-display text-3xl leading-none">
                Bivek Yadav
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-paper/60">
              {site.description}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <Link
                href={site.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 text-paper transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <FaGithub size={18} />
              </Link>
              <Link
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/20 text-paper transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink"
              >
                <FaLinkedin size={18} />
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-paper/40">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-paper/70 transition-colors hover:text-accent"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-paper/40">
              Focus
            </p>
            <ul className="mt-5 space-y-3">
              {focusAreas.map((area) => (
                <li key={area} className="text-sm text-paper/70">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-paper/40">
              Get in touch
            </p>
            <div className="mt-5 space-y-3 text-sm text-paper/70">
              <a
                href={`mailto:${site.email}`}
                className="block break-all transition-colors hover:text-accent"
              >
                {site.email}
              </a>
              <p>{site.availability}</p>
              <p className="text-paper/45">{site.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} Bivek Yadav. Built with care in {site.location}.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-bold uppercase tracking-[0.16em] text-paper/70 transition-colors hover:text-accent"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

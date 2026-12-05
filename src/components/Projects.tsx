import { SiGithub } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

import Reveal from "./Reveal";

export type Project = {
  title: string;
  description: string;
  roles: string[];
  tech: string[];
  href: string;
};

type Props = {
  projects: Project[];
  headingClassName?: string;
};

export default function Projects({ projects, headingClassName = "" }: Props) {
  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Decorative Line */}
      <Reveal variant="line" className="mb-4 h-[2px] w-12 bg-neutral-400" />

      {/* Heading */}
      <Reveal
        as="h2"
        variant="left"
        delay={100}
        className={`${headingClassName} text-lg font-bold tracking-[0.15em] text-white sm:text-xl lg:text-2xl`}
      >
        PROJECTS
      </Reveal>

      <Reveal
        as="p"
        variant="up"
        delay={200}
        className="mt-3 max-w-[480px] text-sm font-light leading-relaxed text-neutral-400 sm:text-base lg:mt-4"
      >
        Some things I&apos;ve built by some of my good friends :)
      </Reveal>

      {/* Project Cards */}
      <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <li key={project.href}>
            <Reveal variant="up" delay={150 + i * 120} className="h-full">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-white/10 bg-neutral-900/70 p-6 transition-colors duration-300 hover:border-white/30 hover:bg-neutral-900"
              >
                {/* Index + Link Icon */}
                <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex items-center gap-1.5 transition-colors group-hover:text-white">
                    <SiGithub className="h-3.5 w-3.5" />
                    <FiArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Title */}
                <h3
                  className={`${headingClassName} mt-4 text-base font-semibold tracking-wide text-white sm:text-lg`}
                >
                  {project.title}
                </h3>

                {/* Roles */}
                {project.roles.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.roles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-2.5 py-0.5 font-mono text-[11px] text-yellow-300"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                )}

                {/* Description */}
                <p className="mt-4 flex-1 text-sm font-light leading-relaxed text-neutral-400">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-neutral-500">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}

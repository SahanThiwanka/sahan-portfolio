import Image from "next/image";
import {
  ArrowUpRight,
  Bus,
  Github,
  HeartPulse,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { projects, site } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const icons: Record<string, React.ReactNode> = {
  "heart-pulse": <HeartPulse size={40} />,
  "shield-check": <ShieldCheck size={40} />,
  bus: <Bus size={40} />,
};

const accentStyles: Record<
  string,
  { border: string; chip: string; fallback: string; button: string }
> = {
  cyan: {
    border: "hover:border-cyan-400/40",
    chip: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
    fallback: "from-cyan-500/20 to-emerald-500/10 text-cyan-300",
    button:
      "border-cyan-400/40 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20",
  },
  violet: {
    border: "hover:border-violet-400/40",
    chip: "border-violet-400/20 bg-violet-400/10 text-violet-200",
    fallback: "from-violet-500/20 to-fuchsia-500/10 text-violet-300",
    button:
      "border-violet-400/40 bg-violet-400/10 text-violet-200 hover:bg-violet-400/20",
  },
  emerald: {
    border: "hover:border-emerald-400/40",
    chip: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
    fallback: "from-emerald-500/20 to-lime-500/10 text-emerald-300",
    button:
      "border-emerald-400/40 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/20",
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="Full-stack products spanning healthcare AI, blockchain and real-time mobile — from concept to deployment."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => {
            const accent = accentStyles[project.accent];
            return (
              <Reveal key={project.title} delay={i * 0.1} className="h-full">
                <TiltCard className="h-full">
                  <article
                    className={`glass group flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 ${accent.border}`}
                  >
                    <div className="relative h-44 overflow-hidden border-b border-white/5">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className={`flex h-full items-center justify-center bg-gradient-to-br ${accent.fallback}`}
                        >
                          {icons[project.icon]}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-zinc-500">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] ${accent.chip}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6">
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${accent.button}`}
                          >
                            Live Demo
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-500">
                            <Smartphone size={13} />
                            Mobile App
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-cyan-400/40 hover:bg-white/10"
          >
            <Github size={16} />
            See more on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}

import { Briefcase, CalendarDays, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Industry experience shipping client projects, and ongoing research building clinical AI systems."
        />

        <div className="relative space-y-10 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-emerald-400/30 before:to-transparent sm:space-y-12">
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 0.1}>
              <article className="relative pl-14">
                <span
                  className={`absolute left-0 top-1 inline-flex h-10 w-10 items-center justify-center rounded-full border ${
                    job.current
                      ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
                      : "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                  }`}
                >
                  <Briefcase size={17} />
                </span>

                <div className="glass glass-hover rounded-2xl p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      {job.role}
                    </h3>
                    {job.current ? (
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <p className="mb-1 text-sm font-medium text-cyan-300">
                    {job.company}
                  </p>
                  <p className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} />
                      {job.location}
                    </span>
                  </p>

                  <ul className="mb-4 space-y-2.5">
                    {job.points.map((point) => (
                      <li
                        key={point.slice(0, 32)}
                        className="flex gap-3 text-sm leading-relaxed text-zinc-400"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

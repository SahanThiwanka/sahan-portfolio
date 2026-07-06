import { Activity, FlaskConical } from "lucide-react";
import { research } from "@/lib/data";
import Reveal from "./Reveal";
import StatValue from "./StatValue";

export default function Research() {
  return (
    <section id="research" className="relative scroll-mt-20 py-24">
      <div
        className="glow-violet absolute right-[-180px] top-10 h-[480px] w-[480px] rounded-full"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/[0.07] via-transparent to-fuchsia-500/[0.05] p-8 sm:p-12">
            <div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
              aria-hidden
            />

            <div className="relative">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
                <FlaskConical size={15} />
                {research.label}
              </p>
              <h2 className="max-w-3xl font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-white sm:text-4xl">
                <span className="text-gradient-violet">
                  {research.title}
                </span>
              </h2>
              <p className="mt-2 text-sm text-zinc-500">
                {research.institution}
              </p>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-400">
                {research.description}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {research.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-violet-400/15 bg-white/[0.03] px-4 py-5 text-center"
                  >
                    <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-violet-300 sm:text-3xl">
                      <StatValue value={metric.value} />
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{metric.label}</p>
                  </div>
                ))}
              </div>

              <ul className="mt-8 grid gap-3 lg:grid-cols-2">
                {research.highlights.map((highlight) => (
                  <li
                    key={highlight.slice(0, 32)}
                    className="flex gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-sm leading-relaxed text-zinc-400"
                  >
                    <Activity
                      size={16}
                      className="mt-0.5 shrink-0 text-violet-400"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-2">
                {research.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs text-violet-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

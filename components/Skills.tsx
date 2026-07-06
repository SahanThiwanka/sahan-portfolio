import {
  Blocks,
  BrainCircuit,
  Database,
  Monitor,
  Server,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, React.ReactNode> = {
  monitor: <Monitor size={20} />,
  server: <Server size={20} />,
  brain: <BrainCircuit size={20} />,
  database: <Database size={20} />,
  blocks: <Blocks size={20} />,
  wrench: <Wrench size={20} />,
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 py-24">
      <div
        className="glow-violet absolute left-[-220px] top-1/3 h-[420px] w-[420px] rounded-full"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Skills"
          title="My technical toolbox"
          description="The technologies I use to ship full-stack products, train AI models and build decentralized systems."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={(i % 3) * 0.08}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-flex rounded-xl bg-gradient-to-br from-cyan-400/20 to-emerald-400/10 p-2.5 text-cyan-300">
                    {icons[group.icon]}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

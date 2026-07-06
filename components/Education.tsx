import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Education" title="Degrees & certifications" />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            {education.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.08}>
                <div className="glass glass-hover flex gap-5 rounded-2xl p-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <GraduationCap size={20} />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                      {item.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-cyan-300">
                      {item.school}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{item.period}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="space-y-5">
            {certifications.map((cert, i) => (
              <Reveal key={cert.title} delay={0.16 + i * 0.08}>
                <div className="glass glass-hover flex gap-4 rounded-2xl p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <Award size={18} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

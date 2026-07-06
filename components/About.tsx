import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import {
  Blocks,
  BrainCircuit,
  Code2,
  GraduationCap,
  Smartphone,
} from "lucide-react";
import { about } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

const icons: Record<string, React.ReactNode> = {
  code: <Code2 size={22} />,
  brain: <BrainCircuit size={22} />,
  blocks: <Blocks size={22} />,
  smartphone: <Smartphone size={22} />,
};

export default function About() {
  const hasPhoto = fs.existsSync(
    path.join(process.cwd(), "public", "images", "profile.jpg")
  );

  return (
    <section id="about" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="About Me"
          title="Software engineering meets healthcare AI"
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Photo */}
          <Reveal className="mx-auto w-full max-w-sm">
            <TiltCard>
              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/30 via-transparent to-emerald-400/30 blur-xl"
                  aria-hidden
                />
                <div className="glass relative overflow-hidden rounded-3xl">
                  {hasPhoto ? (
                    <Image
                      src="/images/profile.jpg"
                      alt="Sahan Thiwanka De Silva"
                      width={640}
                      height={800}
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full items-center justify-center bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10 p-10">
                      <Image
                        src="/images/logo.png"
                        alt="SAHAN"
                        width={280}
                        height={78}
                        className="w-full opacity-80"
                      />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-14">
                    <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
                      Sahan Thiwanka De Silva
                    </p>
                    <p className="text-sm text-cyan-300">
                      Full-Stack Developer & AI Researcher
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Summary */}
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-zinc-400">
              {about.summary.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <p className="flex items-start gap-2 text-sm text-zinc-500">
                <GraduationCap
                  size={18}
                  className="mt-0.5 shrink-0 text-cyan-400"
                />
                BSc (Hons) Software Engineering, University of Plymouth · MSc
                IT (Research), NSBM Green University
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.focus.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="glass glass-hover h-full rounded-2xl p-5">
                <div className="mb-3 inline-flex rounded-xl bg-cyan-400/10 p-2.5 text-cyan-300">
                  {icons[item.icon]}
                </div>
                <h3 className="mb-1.5 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-500">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

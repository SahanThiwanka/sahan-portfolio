import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { site } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 py-24">
      <div
        className="glow-cyan absolute bottom-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full"
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-5">
        <Reveal>
          <div className="glass rounded-3xl p-8 text-center sm:p-14">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Contact
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="text-gradient">great together</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400">
              I&apos;m open to full-stack development roles, AI research
              collaborations and freelance projects. My inbox is always open —
              I&apos;ll get back to you as soon as I can.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-7 py-3.5 text-sm font-semibold text-ink transition-shadow hover:shadow-[0_0_40px_-8px_rgba(34,211,238,0.7)]"
              >
                <Mail size={16} />
                Say Hello
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-white/10"
              >
                <Linkedin size={16} />
                Connect on LinkedIn
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-zinc-500">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
              >
                <Mail size={15} />
                {site.email}
              </a>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
              >
                <Phone size={15} />
                {site.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} />
                {site.location}
              </span>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
              >
                <Github size={15} />
                GitHub
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

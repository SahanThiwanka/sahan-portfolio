"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { site, stats } from "@/lib/data";
import StatValue from "./StatValue";
import TechMarquee from "./TechMarquee";

const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % site.roles.length),
      2600
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* Backdrop */}
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div
        className="glow-cyan absolute -top-40 left-1/2 h-[560px] w-[820px] -translate-x-1/2 rounded-full"
        aria-hidden
      />
      <div
        className="glow-emerald absolute right-[-200px] top-40 h-[420px] w-[420px] rounded-full"
        aria-hidden
      />

      <div className="relative mx-auto grid min-h-[88vh] max-w-6xl items-center gap-8 px-5 pb-12 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        {/* Left — copy */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-display)] text-4xl font-bold leading-tight text-white sm:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">Sahan Thiwanka</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 flex h-10 items-center overflow-hidden font-[family-name:var(--font-display)] text-xl font-semibold text-zinc-300 sm:h-12 sm:text-3xl"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {site.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3 text-sm font-semibold text-ink transition-shadow hover:shadow-[0_0_40px_-8px_rgba(34,211,238,0.7)]"
            >
              View My Work
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-cyan-400/40 hover:bg-white/10"
            >
              <Download size={16} />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 flex items-center gap-5"
          >
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-zinc-500 transition-colors hover:text-cyan-300"
            >
              <Github size={20} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 transition-colors hover:text-cyan-300"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="text-zinc-500 transition-colors hover:text-cyan-300"
            >
              <Mail size={20} />
            </a>
            <span className="flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin size={14} />
              {site.location}
            </span>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 grid w-full max-w-md grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl px-4 py-5 text-center"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-[family-name:var(--font-display)] text-2xl font-bold text-gradient sm:text-3xl">
                  <StatValue value={stat.value} />
                </dd>
                <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right — interactive 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="relative mx-auto h-72 w-full max-w-md cursor-grab active:cursor-grabbing sm:h-96 lg:h-[540px] lg:max-w-none"
        >
          <div
            className="glow-cyan absolute inset-0 scale-125 rounded-full"
            aria-hidden
          />
          <Hero3D />
        </motion.div>
      </div>

      <TechMarquee />
    </section>
  );
}

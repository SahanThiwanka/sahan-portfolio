"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { Download, Menu, Terminal, X } from "lucide-react";
import { site } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <motion.div
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 to-emerald-400"
        aria-hidden
      />
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" aria-label="Sahan — back to top">
          <Image
            src="/images/logo.png"
            alt="SAHAN"
            width={110}
            height={30}
            className="h-6 w-auto"
            priority
          />
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            title="Open terminal (or press ~)"
            aria-label="Open interactive terminal from navbar"
            onClick={() => window.dispatchEvent(new CustomEvent("open-terminal"))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 transition-all hover:bg-emerald-400/20 hover:shadow-[0_0_24px_-6px_rgba(52,211,153,0.6)]"
          >
            <Terminal size={15} />
          </button>
          <a
            href={site.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300 transition-all hover:bg-cyan-400/20 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.5)]"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            type="button"
            aria-label="Open interactive terminal from navbar"
            onClick={() => window.dispatchEvent(new CustomEvent("open-terminal"))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          >
            <Terminal size={14} />
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="text-zinc-300"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-b border-white/10 bg-ink/95 px-5 pb-6 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4 pt-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-zinc-300 hover:text-cyan-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300"
              >
                <Download size={15} />
                Download CV
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}

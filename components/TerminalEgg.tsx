"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Terminal as TerminalIcon, X } from "lucide-react";
import {
  education,
  experience,
  projects,
  research,
  site,
  skillGroups,
} from "@/lib/data";

type Line = { text: string; kind: "input" | "output" | "accent" | "error" };

const BANNER: Line[] = [
  { text: "SAHAN.DEV — interactive shell v1.0.0", kind: "accent" },
  { text: "© 2026 Sahan Thiwanka De Silva. All bugs reserved.", kind: "output" },
  { text: "", kind: "output" },
  { text: "Type 'help' to see available commands.", kind: "output" },
  { text: "", kind: "output" },
];

const JOKES = [
  "Why do programmers prefer dark mode? Because light attracts bugs.",
  "There are only 10 types of people: those who understand binary and those who don't.",
  "A SQL query walks into a bar, goes up to two tables and asks: 'Can I JOIN you?'",
  "I would tell you a UDP joke, but you might not get it.",
  "!false — it's funny because it's true.",
  "99 little bugs in the code, 99 little bugs. Take one down, patch it around… 127 little bugs in the code.",
];

function runCommand(raw: string): { lines: Line[]; action?: string } {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case "":
      return { lines: [] };

    case "help":
      return {
        lines: [
          { text: "Available commands:", kind: "accent" },
          { text: "  about        who is this guy?", kind: "output" },
          { text: "  skills       my technical toolbox", kind: "output" },
          { text: "  projects     things I've built (+ live links)", kind: "output" },
          { text: "  research     my MSc AI research", kind: "output" },
          { text: "  experience   where I've worked", kind: "output" },
          { text: "  education    degrees & certifications", kind: "output" },
          { text: "  contact      how to reach me", kind: "output" },
          { text: "  cv           download my CV", kind: "output" },
          { text: "  github       open my GitHub", kind: "output" },
          { text: "  linkedin     open my LinkedIn", kind: "output" },
          { text: "  joke         a random dev joke", kind: "output" },
          { text: "  whoami       identify yourself", kind: "output" },
          { text: "  neofetch     system info", kind: "output" },
          { text: "  clear        clear the terminal", kind: "output" },
          { text: "  exit         close the terminal", kind: "output" },
          { text: "", kind: "output" },
          { text: "Hint: there's one more command. Real engineers use sudo.", kind: "output" },
        ],
      };

    case "about":
      return {
        lines: [
          { text: "Sahan Thiwanka De Silva", kind: "accent" },
          { text: "Full-Stack Developer & AI Researcher from Colombo, Sri Lanka 🇱🇰", kind: "output" },
          { text: "Currently teaching hospitals to predict sepsis — without sharing patient data.", kind: "output" },
          { text: "Stack of choice: Next.js + TypeScript on the front, Python + PyTorch in the lab.", kind: "output" },
        ],
      };

    case "skills":
      return {
        lines: skillGroups.map((g) => ({
          text: `  ${g.title.padEnd(24)} → ${g.skills.join(", ")}`,
          kind: "output" as const,
        })),
      };

    case "projects":
      return {
        lines: projects.flatMap((p) => [
          { text: `  ${p.title} — ${p.subtitle}`, kind: "accent" as const },
          {
            text: p.link ? `    ↳ ${p.link}` : "    ↳ mobile app (no public demo)",
            kind: "output" as const,
          },
        ]),
      };

    case "research":
      return {
        lines: [
          { text: research.title, kind: "accent" },
          { text: research.institution, kind: "output" },
          { text: research.description, kind: "output" },
          {
            text: `Metrics: ${research.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")}`,
            kind: "output",
          },
        ],
      };

    case "experience":
      return {
        lines: experience.flatMap((job) => [
          { text: `  ${job.role} @ ${job.company}`, kind: "accent" as const },
          { text: `    ${job.period}${job.current ? " (current)" : ""}`, kind: "output" as const },
        ]),
      };

    case "education":
      return {
        lines: education.flatMap((e) => [
          { text: `  ${e.degree}`, kind: "accent" as const },
          { text: `    ${e.school} · ${e.period}`, kind: "output" as const },
        ]),
      };

    case "contact":
      return {
        lines: [
          { text: `  📧 ${site.email}`, kind: "output" },
          { text: `  📱 ${site.phone}`, kind: "output" },
          { text: `  📍 ${site.location}`, kind: "output" },
          { text: `  🔗 ${site.linkedin}`, kind: "output" },
        ],
      };

    case "cv":
      return {
        lines: [{ text: "Downloading Sahan_Thiwanka_CV.pdf …", kind: "accent" }],
        action: "cv",
      };

    case "github":
      return {
        lines: [{ text: `Opening ${site.github} …`, kind: "accent" }],
        action: "github",
      };

    case "linkedin":
      return {
        lines: [{ text: `Opening ${site.linkedin} …`, kind: "accent" }],
        action: "linkedin",
      };

    case "joke":
      return {
        lines: [
          { text: JOKES[Math.floor(Math.random() * JOKES.length)], kind: "output" },
        ],
      };

    case "whoami":
      return {
        lines: [{ text: "visitor_with_excellent_taste", kind: "output" }],
      };

    case "neofetch":
      return {
        lines: [
          { text: "        ▲          sahan@portfolio", kind: "accent" },
          { text: "       ▲ ▲         ---------------", kind: "accent" },
          { text: "      ▲   ▲        OS:      Web (dark mode, obviously)", kind: "output" },
          { text: "     ▲ ▲ ▲ ▲       Host:    Colombo, Sri Lanka", kind: "output" },
          { text: "                   Shell:   next.js 15 + typescript", kind: "output" },
          { text: "                   GPU:     three.js (that planet up top)", kind: "output" },
          { text: "                   Uptime:  coding since 2020", kind: "output" },
          { text: "                   Memory:  30+ trained AI models", kind: "output" },
        ],
      };

    case "sudo":
      return {
        lines: [
          { text: "sudo: missing command. Did you mean 'sudo hire-me'?", kind: "error" },
        ],
      };

    case "hire-me":
    case "hire me":
      return {
        lines: [
          { text: "hire-me: permission denied. Try 'sudo hire-me'.", kind: "error" },
        ],
      };

    case "sudo hire-me":
    case "sudo hire me":
      return {
        lines: [
          { text: "[sudo] password for visitor: ********", kind: "output" },
          { text: "Permission granted ✅", kind: "accent" },
          { text: "Opening email client — let's talk!", kind: "output" },
        ],
        action: "hire",
      };

    case "rm -rf /":
      return {
        lines: [
          { text: "Nice try. This portfolio is immutable — like a good blockchain record.", kind: "error" },
        ],
      };

    case "ls":
      return {
        lines: [
          { text: "about/  skills/  projects/  research/  contact/  secrets/", kind: "output" },
          { text: "(secrets/ is empty. or is it?)", kind: "output" },
        ],
      };

    case "exit":
      return { lines: [], action: "exit" };

    case "clear":
      return { lines: [], action: "clear" };

    default:
      return {
        lines: [
          { text: `command not found: ${cmd}. Type 'help' for the menu.`, kind: "error" },
        ],
      };
  }
}

export default function TerminalEgg() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Global shortcut: ` or ~ opens, Escape closes.
  // Other components (e.g. the navbar button) can open it by dispatching
  // a window "open-terminal" event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" || target.tagName === "TEXTAREA";
      if ((e.key === "`" || e.key === "~") && !typing) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-terminal", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-terminal", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines, open]);

  const submit = useCallback(() => {
    const raw = input;
    setInput("");
    setHistoryIndex(-1);
    if (raw.trim()) setHistory((h) => [raw, ...h].slice(0, 50));

    const { lines: out, action } = runCommand(raw);

    if (action === "clear") {
      setLines([]);
      return;
    }
    if (action === "exit") {
      setOpen(false);
      setLines(BANNER);
      return;
    }

    setLines((prev) => [
      ...prev,
      { text: `sahan@portfolio:~$ ${raw}`, kind: "input" },
      ...out,
    ]);

    if (action === "cv") window.open(site.cv, "_blank");
    if (action === "github") window.open(site.github, "_blank");
    if (action === "linkedin") window.open(site.linkedin, "_blank");
    if (action === "hire") {
      setTimeout(() => {
        window.location.href = `mailto:${site.email}?subject=Let's%20work%20together`;
      }, 900);
    }
  }, [input]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Open terminal (or press ~)"
        aria-label="Open interactive terminal"
        className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-500 transition-all hover:border-emerald-400/40 hover:text-emerald-300"
      >
        <TerminalIcon size={14} className="transition-transform group-hover:scale-110" />
        <span className="hidden sm:inline">terminal</span>
        <kbd className="hidden rounded border border-white/10 bg-white/5 px-1.5 text-[10px] sm:inline">
          ~
        </kbd>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={{ duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="flex h-[440px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#070b13] shadow-[0_30px_80px_-20px_rgba(34,211,238,0.25)]"
              onClick={(e) => {
                e.stopPropagation();
                inputRef.current?.focus();
              }}
            >
              {/* Title bar */}
              <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.03] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <span className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <p className="font-mono text-xs text-zinc-500">
                  sahan@portfolio: ~
                </p>
                <button
                  type="button"
                  aria-label="Close terminal"
                  onClick={() => setOpen(false)}
                  className="text-zinc-500 transition-colors hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Output */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed"
              >
                {lines.map((line, i) => (
                  <p
                    key={`${i}-${line.text.slice(0, 16)}`}
                    className={`whitespace-pre-wrap break-words ${
                      line.kind === "input"
                        ? "text-zinc-500"
                        : line.kind === "accent"
                          ? "text-cyan-300"
                          : line.kind === "error"
                            ? "text-rose-400"
                            : "text-zinc-300"
                    }`}
                  >
                    {line.text || " "}
                  </p>
                ))}
              </div>

              {/* Input */}
              <div className="flex items-center gap-2 border-t border-white/5 px-4 py-3 font-mono text-[13px]">
                <span className="shrink-0 text-emerald-400">
                  sahan@portfolio:~$
                </span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submit();
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      const next = Math.min(historyIndex + 1, history.length - 1);
                      if (history[next] !== undefined) {
                        setHistoryIndex(next);
                        setInput(history[next]);
                      }
                    }
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      const next = historyIndex - 1;
                      setHistoryIndex(Math.max(next, -1));
                      setInput(next < 0 ? "" : history[next]);
                    }
                  }}
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Terminal command input"
                  className="w-full bg-transparent text-zinc-100 caret-cyan-400 outline-none placeholder:text-zinc-600"
                  placeholder="type 'help'"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

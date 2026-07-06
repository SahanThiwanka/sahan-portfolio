import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/data";
import TerminalEgg from "./TerminalEgg";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row">
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()}{" "}
          <span className="text-zinc-300">{site.fullName}</span>. Built with
          Next.js, TypeScript & Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <TerminalEgg />
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 transition-colors hover:text-cyan-300"
          >
            <Github size={18} />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-500 transition-colors hover:text-cyan-300"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-zinc-500 transition-colors hover:text-cyan-300"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

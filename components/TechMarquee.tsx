const techs = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PyTorch",
  "FastAPI",
  "Federated Learning",
  "PostgreSQL",
  "Firebase",
  "Docker",
  "Solidity",
  "Flutter",
  "Tailwind CSS",
];

export default function TechMarquee() {
  const row = [...techs, ...techs];

  return (
    <div className="relative border-y border-white/5 bg-white/[0.015] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-10 hover:[animation-play-state:paused]">
          {row.map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap text-sm font-medium tracking-wide text-zinc-500"
            >
              {tech}
              <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const TECH = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Python",
  "LangChain",
  "LangGraph",
  "RAG",
  "Docker",
];

/** Slow, pausable tech ticker. Every name exists in src/data/skills.ts. */
export function TechMarquee() {
  const items = [...TECH, ...TECH];

  return (
    <div
      className="marquee overflow-hidden border-b border-white/10 py-5"
      aria-label="Core technologies"
    >
      <ul className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap font-mono text-sm text-[#8C99A8]">
        {items.map((name, index) => (
          <li
            key={`${name}-${index}`}
            aria-hidden={index >= TECH.length}
            className="flex items-center gap-10"
          >
            <span>{name}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#2DD4BF]/60" />
          </li>
        ))}
      </ul>
    </div>
  );
}

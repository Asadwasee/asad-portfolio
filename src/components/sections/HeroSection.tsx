import { ArrowRight, Briefcase, Download, ExternalLink, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { TextReveal } from "@/components/ui/TextReveal";

const SNAPSHOT_STACK = ["React", "Next.js", "Node.js", "MongoDB", "Python", "LangGraph"];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28 lg:py-32">
      {/* Background: faint grid + soft accent glow */}
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#2DD4BF]/10 blur-[120px]"
      />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-7">
            <FadeIn>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-[#C9D3DE]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#2DD4BF]/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2DD4BF]" />
                </span>
                Open to opportunities · {PERSONAL_INFO.location}
              </span>
            </FadeIn>

            <div className="space-y-4">
              <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-[#EDF2F7] sm:text-6xl lg:text-7xl">
                <TextReveal text={PERSONAL_INFO.name} delay={0.1} />
              </h1>
              <FadeIn delay={0.35}>
                <p className="text-xl font-medium text-[#2DD4BF] sm:text-2xl">
                  {PERSONAL_INFO.title}
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.45}>
              <p className="max-w-xl text-base leading-relaxed text-[#8C99A8] sm:text-lg">
                {PERSONAL_INFO.heroIntro}
              </p>
            </FadeIn>

            <FadeIn delay={0.55} className="flex flex-wrap items-center gap-3 pt-1">
              <Button href="/projects" variant="primary" size="lg">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={PERSONAL_INFO.resumePath} download variant="secondary" size="lg">
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
              <Button href="/contact" variant="ghost" size="lg">
                <Mail className="h-4 w-4" />
                Contact
              </Button>
            </FadeIn>

            <FadeIn delay={0.65} className="flex flex-wrap items-center gap-5 text-sm">
              <a
                href={PERSONAL_INFO.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#8C99A8] transition-colors hover:text-[#EDF2F7]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#8C99A8] transition-colors hover:text-[#EDF2F7]"
              >
                <Briefcase className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </FadeIn>
          </div>

          {/* Snapshot card (desktop) — all values come from site data */}
          <FadeIn delay={0.5} y={26} className="hidden lg:block">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#11161D] shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="ml-3 font-mono text-xs text-[#8C99A8]">profile.ts</span>
              </div>
              <dl className="space-y-3 p-5 font-mono text-[13px] leading-relaxed">
                <div>
                  <dt className="text-[#8C99A8]">role</dt>
                  <dd className="text-[#99F6E4]">{PERSONAL_INFO.title}</dd>
                </div>
                <div>
                  <dt className="text-[#8C99A8]">location</dt>
                  <dd className="text-[#EDF2F7]">{PERSONAL_INFO.location}</dd>
                </div>
                <div>
                  <dt className="text-[#8C99A8]">stack</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {SNAPSHOT_STACK.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs text-[#C9D3DE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#8C99A8]">status</dt>
                  <dd className="text-[#EDF2F7]">Open to opportunities</dd>
                </div>
              </dl>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}

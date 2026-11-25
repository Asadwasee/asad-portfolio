import { ArrowRight, Briefcase, Download, ExternalLink, Mail } from "lucide-react";
import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70 py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-[#8B5CF6]/10 via-[#38BDF8]/5 to-transparent"
      />

      <Container>
        <div className="max-w-3xl space-y-6">
          <FadeIn>
            <Badge variant="secondary" className="font-mono">
              {PERSONAL_INFO.location}
            </Badge>
          </FadeIn>

          <FadeIn delay={0.08} className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xl font-semibold text-[#8B5CF6] sm:text-2xl">
              {PERSONAL_INFO.title}
            </p>
          </FadeIn>

          <FadeIn delay={0.16}>
          <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {PERSONAL_INFO.heroIntro}
          </p>
          </FadeIn>

          {/* Primary & Resume Actions */}
          <FadeIn delay={0.24} className="flex flex-wrap items-center gap-3 pt-2">
            <Button href="/projects" variant="primary" size="lg">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button href={PERSONAL_INFO.resumePath} download variant="secondary" size="lg">
              <Download className="h-4 w-4" />
              Download Resume
            </Button>

            <Button href="/contact" variant="outline" size="lg">
              <Mail className="h-4 w-4" />
              Contact
            </Button>
          </FadeIn>

          {/* Social Links */}
          <FadeIn delay={0.32} className="flex flex-wrap items-center gap-4 pt-2 text-sm">
            <a
              href={PERSONAL_INFO.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <span className="text-slate-700">|</span>

            <a
              href={PERSONAL_INFO.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#38BDF8] transition-colors hover:underline"
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
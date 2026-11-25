import { ArrowRight, Briefcase, ExternalLink, Mail, Phone } from "lucide-react";
import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <Container>
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Contact"
              title="Get in Touch"
              description="Open to full-stack MERN, Next.js, and AI/ML opportunities, internships, and freelance collaborations."
              className="mb-0"
            />

            <Button href="/contact" variant="primary" size="lg">
              Open Contact Page
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-800 pt-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="rounded-xl border border-slate-800 bg-[#090D16] p-4 transition-colors hover:border-[#8B5CF6]/60"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                <Mail className="h-4 w-4 text-[#8B5CF6]" />
                <span>Email</span>
              </div>
              <p className="mt-1.5 font-medium text-[#F8FAFC] break-all">
                {PERSONAL_INFO.email}
              </p>
            </a>

            <div className="rounded-xl border border-slate-800 bg-[#090D16] p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
                <Phone className="h-4 w-4 text-[#38BDF8]" />
                <span>Phone / WhatsApp</span>
              </div>
              <p className="mt-1.5 font-medium text-[#F8FAFC]">
                {PERSONAL_INFO.phone}
              </p>
            </div>

            <a
              href={PERSONAL_INFO.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-[#090D16] p-4 transition-colors hover:border-[#8B5CF6]/60"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
              <p className="mt-1.5 font-medium text-[#F8FAFC]">
                @{PERSONAL_INFO.socials.github.handle}
              </p>
            </a>

            <a
              href={PERSONAL_INFO.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 bg-[#090D16] p-4 transition-colors hover:border-[#38BDF8]/60"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                <span>LinkedIn</span>
                <Briefcase className="h-3.5 w-3.5 text-[#38BDF8]" />
              </div>
              <p className="mt-1.5 font-medium text-[#38BDF8]">
                {PERSONAL_INFO.socials.linkedin.handle}
              </p>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
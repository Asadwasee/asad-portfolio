import { EXPERIENCE_ITEMS } from "@/data/experience";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-800/70 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Work Experience"
          title="Internship & Practical Experience"
          description="Hands-on frontend engineering, reusable UI development, and REST API integration."
        />

        <FadeIn className="space-y-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <div
              key={`${item.company}-${item.duration}`}
              className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-xl font-semibold text-[#F8FAFC]">
                    {item.role} — {item.company}
                  </h3>
                  <p className="text-sm text-[#94A3B8]">{item.location}</p>
                </div>
                <Badge variant="primary" className="w-fit font-mono">
                  {item.duration}
                </Badge>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#94A3B8]">
                {item.responsibilities.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </FadeIn>
      </Container>
    </section>
  );
}
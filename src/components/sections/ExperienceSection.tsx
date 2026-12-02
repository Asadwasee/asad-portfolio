import { EXPERIENCE_ITEMS } from "@/data/experience";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/10 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Work Experience"
          title="Internship & Practical Experience"
          description="Hands-on frontend engineering, reusable UI development, and REST API integration."
        />

        <FadeIn className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
          {EXPERIENCE_ITEMS.map((item) => (
            <div
              key={`${item.company}-${item.duration}`}
              className="relative rounded-2xl border border-white/10 bg-[#11161D] p-6 transition-colors hover:border-white/20 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 border-[#2DD4BF] bg-[#0A0D12] sm:-left-[39px]"
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-semibold text-[#EDF2F7]">
                    {item.role} — {item.company}
                  </h3>
                  <p className="text-sm text-[#8C99A8]">{item.location}</p>
                </div>
                <Badge variant="primary" className="w-fit font-mono">
                  {item.duration}
                </Badge>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#8C99A8]">
                {item.responsibilities.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#67E8F9]" />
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
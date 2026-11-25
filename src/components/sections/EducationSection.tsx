import { EDUCATION_ITEMS } from "@/data/education";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";

export function EducationSection() {
  return (
    <section id="education" className="border-b border-slate-800/70 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Formal software engineering education."
        />

        <FadeIn className="space-y-6">
          {EDUCATION_ITEMS.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-2xl border border-slate-800 bg-[#111827] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#F8FAFC]">
                  {edu.degree}
                </h3>
                <p className="text-sm text-[#94A3B8]">
                  {edu.institution} — {edu.location}
                </p>
              </div>

              <Badge variant="secondary" className="w-fit font-mono">
                {edu.period}
              </Badge>
            </div>
          ))}
        </FadeIn>
      </Container>
    </section>
  );
}
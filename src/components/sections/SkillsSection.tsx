import { SKILL_CATEGORIES } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-slate-800/70 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies & Tools"
          description="Organized across frontend, backend, databases, AI/machine learning, development tools, and AI assistants."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => (
            <FadeIn key={category.title} delay={(index % 3) * 0.08}>
            <div className="h-full rounded-2xl border border-slate-800 bg-[#111827] p-6 transition-colors hover:border-[#8B5CF6]/40">
              <h3 className="mb-4 text-base font-semibold text-[#F8FAFC]">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill.name}
                    variant={category.accent === "primary" ? "primary" : "secondary"}
                  >
                    {skill.level ? `${skill.name} — ${skill.level}` : skill.name}
                  </Badge>
                ))}
              </div>
            </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
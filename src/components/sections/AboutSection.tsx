import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-800/70 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Software Engineering, Full Stack MERN & AI Systems"
          description="Practical development background across responsive web applications, REST APIs, databases, and applied AI workflows."
        />

        <FadeIn className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {PERSONAL_INFO.aboutSummary.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-[#94A3B8] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111827] p-6 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
              Core Focus Areas
            </h3>
            <ul className="space-y-3 text-sm text-[#94A3B8]">
              <li className="border-b border-slate-800/80 pb-2.5">
                <span className="block font-medium text-[#F8FAFC]">
                  Full Stack Web Development
                </span>
                React.js, Next.js, TypeScript, Node.js, Express, MongoDB
              </li>
              <li className="border-b border-slate-800/80 pb-2.5">
                <span className="block font-medium text-[#F8FAFC]">
                  Generative &amp; Agentic AI
                </span>
                LangGraph, LangChain, RAG, LLM integrations &amp; APIs
              </li>
              <li>
                <span className="block font-medium text-[#F8FAFC]">
                  Engineering Practices
                </span>
                Reusable UI modules, Git/GitHub workflows, REST APIs
              </li>
            </ul>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
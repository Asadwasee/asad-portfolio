import { PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-20">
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
                className="text-sm leading-relaxed text-[#8C99A8] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#11161D] p-6 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#EDF2F7]">
              Core Focus Areas
            </h3>
            <ul className="space-y-3 text-sm text-[#8C99A8]">
              <li className="border-b border-white/10 pb-2.5">
                <span className="block font-medium text-[#EDF2F7]">
                  Full Stack Web Development
                </span>
                React.js, Next.js, TypeScript, Node.js, Express, MongoDB
              </li>
              <li className="border-b border-white/10 pb-2.5">
                <span className="block font-medium text-[#EDF2F7]">
                  Generative &amp; Agentic AI
                </span>
                LangGraph, LangChain, RAG, LLM integrations &amp; APIs
              </li>
              <li>
                <span className="block font-medium text-[#EDF2F7]">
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
import { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    accent: "primary",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript", level: "Strong" },
      { name: "TypeScript", level: "Working Knowledge" },
      { name: "React.js", level: "Strong" },
      { name: "Next.js", level: "Working Knowledge" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    accent: "secondary",
    skills: [
      { name: "Node.js", level: "Working Knowledge" },
      { name: "Express.js", level: "Working Knowledge" },
      { name: "RESTful APIs" },
      { name: "JWT Authentication" },
    ],
  },
  {
    title: "Databases",
    accent: "primary",
    skills: [
      { name: "MongoDB", level: "Strong" },
      { name: "PostgreSQL", level: "Working Knowledge" },
      { name: "SQL" },
      { name: "Redis" },
    ],
  },
  {
    title: "AI / Machine Learning",
    accent: "secondary",
    skills: [
      { name: "Python", level: "Working Knowledge" },
      { name: "Machine Learning", level: "Working Knowledge" },
      { name: "TensorFlow", level: "Working Knowledge" },
      { name: "LangChain", level: "Working Knowledge" },
      { name: "LangGraph", level: "Working Knowledge" },
      { name: "RAG" },
      { name: "OpenAI API" },
      { name: "Large Language Models" },
      { name: "Generative AI" },
      { name: "Prompt Engineering" },
    ],
  },
  {
    title: "Tools",
    accent: "primary",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker", level: "Working Knowledge" },
      { name: "VS Code" },
      { name: "Postman" },
    ],
  },
  {
    title: "AI Tools",
    accent: "secondary",
    skills: [
      { name: "ChatGPT" },
      { name: "Claude" },
      { name: "Gemini" },
    ],
  },
];
import { ProjectItem } from "@/types";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "ai-research-report-generation-agent",
    title: "AI Research & Report Generation Agent",
    category: "Agentic AI / Generative AI",
    githubUrl: "https://github.com/Asadwasee/ai_research",
    shortDescription:
      "An AI-powered research system that generates structured research reports through an agentic workflow.",
    architectureNote: "Planner -> Researcher -> Writer",
    highlights: [
      "Multi-agent research workflow",
      "Web research",
      "Academic research",
      "Structured report generation",
      "Streaming progress updates (Server-Sent Events)",
      "React-based dashboard",
      "Pydantic-validated schemas for sources, claims, and reports",
      "Copy and Markdown download of generated reports",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Gemini API",
      "Tavily",
      "arXiv",
      "Pydantic",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    slug: "fresheye-ai",
    title: "FreshEye AI — Fruit Freshness Detection & Advisory System",
    category: "Artificial Intelligence / Machine Learning",
    githubUrl: "https://github.com/Asadwasee/fresheye-ai",
    shortDescription:
      "An AI-powered fruit freshness detection and advisory system that classifies fruit from a photo and generates grounded storage and food-safety advice.",
    highlights: [
      "YOLO-based fruit freshness classification (Fresh / Unripe / Rotten) with confidence score",
      "Single and batch image inspection",
      "Non-fruit image detection instead of a forced verdict",
      "RAG pipeline for advice grounded in a curated knowledge base",
      "AI agent for follow-up questions about an inspected fruit",
      "Switchable LLM backend: Groq (hosted) or Ollama (local)",
    ],
    technologies: [
      "Python",
      "Flask",
      "YOLO (Ultralytics)",
      "LangChain",
      "ChromaDB",
      "Llama 3",
      "HTML / CSS / JavaScript",
    ],
  },
  {
    slug: "ai-powered-healthcare-website",
    title: "AI-Powered Healthcare Website",
    category: "Full Stack MERN Development",
    githubUrl: "https://github.com/Asadwasee/ai-powered-healthcare-website",
    shortDescription:
      "A full-stack healthcare platform developed using MERN architecture.",
    highlights: [
      "Doctor listing and doctor detail pages",
      "Appointment booking form with confirmation",
      "Health blogs, emergency services, and contact page with embedded map",
      "Login, signup, and forgot-password screens",
      "JWT authentication on the Express backend",
      "Lab test and lab booking API",
      "Context API for global state",
      "MVC backend: routes, controllers, models, and middleware",
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    internshipProject: true,
  },
  {
    slug: "baig-tours",
    title: "Baig Tours — Travel & Tours Booking Platform",
    category: "Full Stack Web Development",
    githubUrl: "https://github.com/Asadwasee/baig-tours",
    shortDescription:
      "A full-stack travel and tours booking platform.",
    highlights: [
      "Next.js App Router",
      "Dynamic package detail pages",
      "JWT authentication",
      "Protected admin routes",
      "Tour booking workflow",
      "Booking status tracking",
      "Admin dashboard",
      "Package management",
      "Customer and review management",
      "Image upload integration",
      "Customer notifications",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Cloudinary",
      "Multer",
      "Nodemailer",
    ],
    internshipProject: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return PROJECTS.map((project) => project.slug);
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(PROJECTS.map((project) => project.category)));
}
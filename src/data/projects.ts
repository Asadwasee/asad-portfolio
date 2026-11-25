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
      "Streaming progress updates",
      "React-based dashboard",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Gemini API",
      "Tavily",
      "arXiv",
      "React",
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
      "An AI-powered fruit freshness detection and advisory system.",
    highlights: [
      "Fruit image analysis",
      "Machine learning-based freshness classification",
      "Backend API integration",
      "Mobile application",
      "Freshness-related advisory functionality",
    ],
    technologies: [
      "React Native",
      "Python",
      "FastAPI",
      "TensorFlow / Keras",
      "MongoDB",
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
      "MVC architecture",
      "Reusable React components",
      "Context-based global state",
      "Custom hooks",
      "API service modules",
      "REST API integration",
      "Route, Middleware, Controller, Model backend structure",
      "MongoDB persistence for doctors, appointments, medicine, and lab modules",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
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
import { NavItem, PersonalInfo } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/contact" },
];

export const PERSONAL_INFO: PersonalInfo = {
  name: "Asad Waseem",
  title: "Full Stack MERN + AI Developer",
  location: "Lahore, Pakistan",
  email: "asadwaseem299@gmail.com",
  phone: "+92 340 0724924",
  whatsapp: "+92 340 0724924",
  resumePath: "/resume.pdf",
  heroIntro:
    "I build modern full-stack web applications and AI-powered solutions using React, Next.js, Node.js, Python, and modern AI technologies.",
  aboutSummary: [
    "I am a Software Engineering student at the University of Science and Technology, Lahore (November 2022 – November 2026), focused on building full-stack MERN applications alongside practical AI, Generative AI, and Agentic AI systems.",
    "During my internship at Codecelix (March 2026 – September 2026), I built responsive React and Tailwind CSS interfaces, created reusable UI modules, integrated Node.js and Express REST APIs, and collaborated on UI/UX and cross-browser improvements.",
    "My project work spans multi-agent research workflows with LangGraph and FastAPI, fruit freshness detection with TensorFlow/Keras and React Native, and full-stack web platforms built with React, Next.js, Node.js, Express, and MongoDB.",
  ],
  socials: {
    github: {
      name: "GitHub",
      url: "https://github.com/Asadwasee",
      handle: "Asadwasee",
    },
    linkedin: {
      name: "LinkedIn",
      url: "https://linkedin.com/in/asad-waseem-29f2003",
      handle: "asad-waseem-29f2003",
    },
  },
};
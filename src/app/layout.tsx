import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PERSONAL_INFO } from "@/data/personal";
import { getSiteUrl } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`,
    template: `%s | ${PERSONAL_INFO.name}`,
  },
  description: PERSONAL_INFO.heroIntro,
  keywords: [
    "Asad Waseem",
    "Full Stack MERN Developer",
    "Next.js Developer",
    "AI Developer",
    "Agentic AI",
    "LangGraph",
    "React",
    "Node.js",
    "Lahore",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: `${PERSONAL_INFO.name} Portfolio`,
    title: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`,
    description: PERSONAL_INFO.heroIntro,
  },
  twitter: {
    card: "summary",
    title: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`,
    description: PERSONAL_INFO.heroIntro,
  },
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.socials.github.url }],
};

export const viewport: Viewport = {
  themeColor: "#0A0D12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#0A0D12] font-sans text-[#EDF2F7] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#2DD4BF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0A0D12]"
        >
          Skip to main content
        </a>
        <MotionProvider>
        <ScrollProgress />
        <Navbar />
        <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </div>
        <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
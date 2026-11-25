import Link from "next/link";
import { Briefcase, ExternalLink, Mail, MapPin } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#090D16] py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Left Identity */}
          <div className="space-y-2">
            <Link
              href="/"
              className="font-mono text-base font-semibold text-[#F8FAFC]"
            >
              {PERSONAL_INFO.name}
            </Link>
            <p className="text-sm text-[#94A3B8]">{PERSONAL_INFO.title}</p>
            <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Middle Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8]/50 hover:text-[#F8FAFC]"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#111827] px-3 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC]"
            >
              <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/70 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
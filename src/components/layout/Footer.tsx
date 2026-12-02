import Link from "next/link";
import { Briefcase, ExternalLink, Mail, MapPin } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0A0D12] py-12">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Left Identity */}
          <div className="space-y-2">
            <Link
              href="/"
              className="font-mono text-base font-semibold text-[#EDF2F7]"
            >
              {PERSONAL_INFO.name}
            </Link>
            <p className="text-sm text-[#8C99A8]">{PERSONAL_INFO.title}</p>
            <p className="flex items-center gap-1.5 text-xs text-[#8C99A8]">
              <MapPin className="h-3.5 w-3.5 text-[#67E8F9]" />
              {PERSONAL_INFO.location}
            </p>
          </div>

          {/* Middle Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#8C99A8] transition-colors hover:text-[#EDF2F7]"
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
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#11161D] px-3 py-2 text-xs font-medium text-[#8C99A8] transition-colors hover:border-[#2DD4BF]/50 hover:text-[#EDF2F7]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#11161D] px-3 py-2 text-xs font-medium text-[#8C99A8] transition-colors hover:border-[#67E8F9]/50 hover:text-[#EDF2F7]"
            >
              <Briefcase className="h-3.5 w-3.5 text-[#67E8F9]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#11161D] px-3 py-2 text-xs font-medium text-[#8C99A8] transition-colors hover:border-[#2DD4BF]/50 hover:text-[#EDF2F7]"
            >
              <Mail className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C99A8]">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
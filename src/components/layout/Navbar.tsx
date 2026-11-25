"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Code2, ExternalLink, Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on Escape for keyboard users.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#090D16]/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#8B5CF6]">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-tight sm:text-base">
              asad<span className="text-[#8B5CF6]">.</span>dev
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "text-[#38BDF8]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={PERSONAL_INFO.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#94A3B8] transition-colors hover:bg-slate-800/70 hover:text-[#F8FAFC]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Button href={PERSONAL_INFO.resumePath} download variant="outline" size="sm">
              Resume
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#94A3B8] hover:bg-slate-800/70 hover:text-[#F8FAFC] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="border-t border-slate-800 bg-[#090D16] md:hidden">
          <Container className="py-4 space-y-3">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-[#111827] text-[#38BDF8]"
                      : "text-[#94A3B8] hover:bg-[#111827] hover:text-[#F8FAFC]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 border-t border-slate-800 pt-3">
              <Button
                href={PERSONAL_INFO.socials.github.url}
                target="_blank"
                variant="secondary"
                size="sm"
                className="flex-1"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
              <Button
                href={PERSONAL_INFO.resumePath}
                download
                variant="primary"
                size="sm"
                className="flex-1"
              >
                Resume PDF
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
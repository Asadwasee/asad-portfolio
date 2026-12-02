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
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the home-page section currently in view.
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = NAV_ITEMS.filter((item) => item.href.startsWith("/#")).map((item) =>
      item.href.slice(2)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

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
    if (href.startsWith("/#")) return pathname === "/" && activeSection === href.slice(2);
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-white/10 bg-[#0A0D12]/85" : "border-transparent bg-[#0A0D12]/40"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#EDF2F7] transition-colors hover:text-[#67E8F9]"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#2DD4BF]/40 bg-[#2DD4BF]/15 text-[#2DD4BF]">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="font-mono text-sm font-semibold tracking-tight sm:text-base">
              asad<span className="text-[#2DD4BF]">.</span>dev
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
                    ? "text-[#67E8F9]"
                    : "text-[#8C99A8] hover:text-[#EDF2F7]"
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
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#8C99A8] transition-colors hover:bg-white/5 hover:text-[#EDF2F7]"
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
            className="inline-flex items-center justify-center rounded-lg p-2 text-[#8C99A8] hover:bg-white/5 hover:text-[#EDF2F7] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-[#0A0D12] md:hidden">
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
                      ? "bg-[#11161D] text-[#67E8F9]"
                      : "text-[#8C99A8] hover:bg-[#11161D] hover:text-[#EDF2F7]"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 border-t border-white/10 pt-3">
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
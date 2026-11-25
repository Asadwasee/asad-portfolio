import Link from "next/link";
import { ArrowLeft, Briefcase, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { PERSONAL_INFO } from "@/data/personal";
import { buildPageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = buildPageMetadata({
  title: "Contact",
  description: `Get in touch with ${PERSONAL_INFO.name} for Full Stack MERN, Next.js, and AI development roles or freelance projects.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="py-16 sm:py-20">
      <Container>
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <SectionHeading
          eyebrow="Contact"
          title="Let’s Work Together"
          description="Have a full-time role, internship, or freelance project in mind? Send a message below or connect directly."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Direct Contact Info */}
          <aside className="space-y-4 rounded-2xl border border-slate-800 bg-[#111827] p-6 h-fit">
            <h2 className="text-base font-semibold text-[#F8FAFC]">
              Direct Contact Details
            </h2>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <div>
                  <span className="block text-xs text-[#94A3B8]">Email</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-medium text-[#F8FAFC] hover:text-[#38BDF8] break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <div>
                  <span className="block text-xs text-[#94A3B8]">
                    Phone / WhatsApp
                  </span>
                  <span className="font-medium text-[#F8FAFC]">
                    {PERSONAL_INFO.phone}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                <div>
                  <span className="block text-xs text-[#94A3B8]">Location</span>
                  <span className="font-medium text-[#F8FAFC]">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 flex flex-col gap-2.5 text-xs">
              <a
                href={PERSONAL_INFO.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/60"
              >
                <span>GitHub (@{PERSONAL_INFO.socials.github.handle})</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
              </a>

              <a
                href={PERSONAL_INFO.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-slate-800 bg-[#090D16] px-3.5 py-2.5 font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/60"
              >
                <span>LinkedIn Profile</span>
                <Briefcase className="h-3.5 w-3.5 text-[#38BDF8]" />
              </a>
            </div>
          </aside>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
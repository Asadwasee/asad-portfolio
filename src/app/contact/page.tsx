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
            className="inline-flex items-center gap-1.5 text-sm text-[#8C99A8] transition-colors hover:text-[#EDF2F7]"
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
          <aside className="space-y-4 rounded-2xl border border-white/10 bg-[#11161D] p-6 h-fit">
            <h2 className="text-base font-semibold text-[#EDF2F7]">
              Direct Contact Details
            </h2>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                <div>
                  <span className="block text-xs text-[#8C99A8]">Email</span>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-medium text-[#EDF2F7] hover:text-[#67E8F9] break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#67E8F9]" />
                <div>
                  <span className="block text-xs text-[#8C99A8]">
                    Phone / WhatsApp
                  </span>
                  <span className="font-medium text-[#EDF2F7]">
                    {PERSONAL_INFO.phone}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                <div>
                  <span className="block text-xs text-[#8C99A8]">Location</span>
                  <span className="font-medium text-[#EDF2F7]">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 flex flex-col gap-2.5 text-xs">
              <a
                href={PERSONAL_INFO.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-white/10 bg-[#0A0D12] px-3.5 py-2.5 font-medium text-[#EDF2F7] transition-colors hover:border-[#2DD4BF]/60"
              >
                <span>GitHub (@{PERSONAL_INFO.socials.github.handle})</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#8C99A8]" />
              </a>

              <a
                href={PERSONAL_INFO.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-white/10 bg-[#0A0D12] px-3.5 py-2.5 font-medium text-[#EDF2F7] transition-colors hover:border-[#67E8F9]/60"
              >
                <span>LinkedIn Profile</span>
                <Briefcase className="h-3.5 w-3.5 text-[#67E8F9]" />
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
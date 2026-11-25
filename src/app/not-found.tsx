import Link from "next/link";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-[#111827] p-8 sm:p-10 text-center space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
            404 — Page Not Found
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            This Page Could Not Be Found
          </h1>

          <p className="text-sm leading-relaxed text-[#94A3B8]">
            The route you requested does not exist or may have moved. Return to
            the portfolio homepage or explore the completed projects.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button href="/" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>

            <Button href="/projects" variant="outline">
              <FolderGit2 className="h-4 w-4" />
              View Projects
            </Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
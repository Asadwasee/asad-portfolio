import { ExternalLink } from "lucide-react";
import { getGitHubContributions } from "@/lib/github";
import { PERSONAL_INFO } from "@/data/personal";

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-slate-800/70",
  1: "bg-[#2DD4BF]/30",
  2: "bg-[#2DD4BF]/55",
  3: "bg-[#2DD4BF]/80",
  4: "bg-[#67E8F9]",
};

export function GitHubContributionsSkeleton() {
  return (
    <div
      className="mt-8 rounded-2xl border border-white/10 bg-[#11161D] p-6"
      aria-busy="true"
      aria-label="Loading GitHub contribution activity"
    >
      <div className="mb-5 h-5 w-56 animate-pulse rounded bg-slate-800/80" />
      <div className="h-[104px] animate-pulse rounded-lg bg-slate-800/50" />
    </div>
  );
}

export async function GitHubContributions() {
  const username =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME ||
  PERSONAL_INFO.socials.github.handle ||
  "Asadwasee";
  
  const data = await getGitHubContributions(username);

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-[#11161D] p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-[#EDF2F7]">
            GitHub Contribution Activity
          </h3>
          <p className="text-xs text-[#8C99A8]">
            {data
              ? `${data.totalLastYear} public contributions in the last year (@${username})`
              : `Public repository activity for @${username}`}
          </p>
        </div>

        <a
          href={PERSONAL_INFO.socials.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#67E8F9] hover:underline"
        >
          <span>View GitHub Profile</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {data ? (
        <div className="overflow-x-auto pb-2">
          <div
            className="inline-flex gap-1"
            role="img"
            aria-label={`GitHub contribution graph for ${username}`}
          >
            {data.weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {weekIndex === 0 &&
                  Array.from({ length: data.firstWeekOffset }, (_, i) => (
                    <span key={`pad-${i}`} aria-hidden="true" className="h-3 w-3" />
                  ))}
                {week.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.date}: ${day.count} contributions`}
                    className={`h-3 w-3 rounded-[3px] ${LEVEL_COLORS[day.level]}`}
                  />
                ))}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-end gap-1.5 text-[11px] text-[#8C99A8]">
            <span>Less</span>
            <span className="h-2.5 w-2.5 rounded-[2px] bg-slate-800/70" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2DD4BF]/30" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2DD4BF]/55" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#2DD4BF]/80" />
            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#67E8F9]" />
            <span>More</span>
          </div>
        </div>
      ) : (
        <p className="rounded-xl border border-white/10 bg-[#0A0D12] p-4 text-xs text-[#8C99A8]">
          Live contribution graph could not be loaded right now. Visit{" "}
          <a
            href={PERSONAL_INFO.socials.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#67E8F9] hover:underline"
          >
            github.com/{username}
          </a>{" "}
          to view public repositories and commit history directly.
        </p>
      )}
    </div>
  );
}
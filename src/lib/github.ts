export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionData {
  totalLastYear: number;
  weeks: ContributionDay[][];
}

export async function getGitHubContributions(
  username: string
): Promise<GitHubContributionData | null> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
        username
      )}?y=last`,
      {
        next: { revalidate: 3600 }, // 1 hour server cache
      }
    );

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as {
      total?: { lastYear?: number };
      contributions?: ContributionDay[];
    };

    if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
      return null;
    }

    // Group daily entries into 7-day columns (weeks)
    const weeks: ContributionDay[][] = [];
    for (let i = 0; i < data.contributions.length; i += 7) {
      weeks.push(data.contributions.slice(i, i + 7));
    }

    return {
      totalLastYear: data.total?.lastYear ?? 0,
      weeks,
    };
  } catch {
    return null;
  }
}
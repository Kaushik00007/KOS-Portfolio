// Utility to fetch GitHub contribution metrics for the Resume app.
// Prefers build-time JSON and falls back to GitHub GraphQL when a token is available.

export interface GitHubLanguageMetric {
  name: string;
  percent: number;
}

export interface GitHubMetrics {
  totalCommits: number;
  topLanguages: GitHubLanguageMetric[];
  mergedPRs: number;
  ciPassing: number; // ratio 0-1 or percentage depending on view
}

export interface GitHubMetricsResult {
  loading: boolean;
  error?: string | null;
  metrics?: GitHubMetrics | null;
}

export interface GitHubMetricsOptions {
  token?: string;
  username?: string;
  fallbackUrl?: string;
}

const DEFAULT_METRICS_URL = "/data/github-metrics.json";

export async function fetchGitHubMetrics(
  options: GitHubMetricsOptions = {},
): Promise<GitHubMetricsResult> {
  const { token, username = "YOUR_GITHUB_USERNAME", fallbackUrl } = options;

  const url = fallbackUrl ?? DEFAULT_METRICS_URL;

  // Try build-time JSON first.
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as Partial<GitHubMetrics>;
      if (isValidMetrics(data)) {
        return { loading: false, error: null, metrics: data as GitHubMetrics };
      }
    }
  } catch (error) {
    console.warn("Failed to load build-time GitHub metrics JSON", error);
  }

  // Fallback to GitHub GraphQL if token is provided.
  if (token) {
    try {
      const liveMetrics = await fetchFromGitHubGraphQL(token, username);
      return { loading: false, error: null, metrics: liveMetrics };
    } catch (error) {
      console.error("GitHub GraphQL metrics fetch failed", error);
      return {
        loading: false,
        error:
          "Unable to fetch GitHub metrics from the API. Please try again later or provide build-time metrics.",
        metrics: null,
      };
    }
  }

  // If both methods fail, return an error with guidance.
  return {
    loading: false,
    error:
      "GitHub metrics are not available. Provide GH_TOKEN at build time to fetch them, or generate public/data/github-metrics.json.",
    metrics: null,
  };
}

function isValidMetrics(data: Partial<GitHubMetrics> | null | undefined): boolean {
  if (!data) return false;
  if (typeof data.totalCommits !== "number") return false;
  if (!Array.isArray(data.topLanguages)) return false;
  if (typeof data.mergedPRs !== "number") return false;
  if (typeof data.ciPassing !== "number") return false;
  return true;
}

async function fetchFromGitHubGraphQL(
  token: string,
  username: string,
): Promise<GitHubMetrics> {
  const endpoint = "https://api.github.com/graphql";

  // NOTE: This is a simplified example query. In practice you may want to tune
  // it for your repositories, time ranges, and metrics.
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          totalCommitContributions
        }
        repositories(first: 20, orderBy: {field: PUSHED_AT, direction: DESC}) {
          nodes {
            name
            primaryLanguage {
              name
            }
            pullRequests(states: MERGED) {
              totalCount
            }
          }
        }
      }
    }
  `;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL request failed with status ${res.status}`);
  }

  // Type kept loose on purpose; we validate below.
  const json = (await res.json()) as any;

  if (json.errors) {
    throw new Error("GitHub GraphQL returned errors");
  }

  const user = json.data?.user;
  if (!user) {
    throw new Error("GitHub user data missing from response");
  }

  const totalCommits: number =
    user.contributionsCollection?.totalCommitContributions ?? 0;

  const repos: any[] = user.repositories?.nodes ?? [];

  const languageCounts = new Map<string, number>();
  let mergedPRs = 0;

  repos.forEach((repo) => {
    const langName: string | undefined = repo.primaryLanguage?.name ?? undefined;
    if (langName) {
      languageCounts.set(langName, (languageCounts.get(langName) ?? 0) + 1);
    }
    const repoMerged = repo.pullRequests?.totalCount ?? 0;
    mergedPRs += repoMerged;
  });

  const totalLangCount = Array.from(languageCounts.values()).reduce(
    (sum, value) => sum + value,
    0,
  );

  const topLanguages: GitHubLanguageMetric[] = Array.from(
    languageCounts.entries(),
  )
    .map(([name, count]) => ({
      name,
      percent: totalLangCount ? (count / totalLangCount) * 100 : 0,
    }))
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 5);

  // Placeholder CI passing ratio; a real implementation could use build APIs.
  const ciPassing = 0.95; // 95% as a scaffold value.

  return {
    totalCommits,
    topLanguages,
    mergedPRs,
    ciPassing,
  };
}

// NOTES FOR IMPLEMENTORS:
// - Never commit GH_TOKEN to the repository.
// - Use GitHub Actions or another CI system to run a small Node script that
//   calls the GraphQL API with GH_TOKEN and writes the resulting metrics to
//   public/data/github-metrics.json.
// - The Resume app will then pick up that JSON at runtime without needing a token.

// Example GraphQL query location:
//   See the `query` string above in fetchFromGitHubGraphQL(). You can copy that
//   into a scripts/fetch-github-metrics.js Node script to generate metrics.

import type { Loader } from 'astro/loaders';

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

const PER_PAGE = 100;

async function fetchRepos(user: string): Promise<GitHubRepo[]> {
  const repos: GitHubRepo[] = [];
  for (let page = 1; ; page++) {
    const url = `https://api.github.com/users/${user}/repos?type=owner&per_page=${PER_PAGE}&page=${page}`;
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' },
    });
    if (!res.ok) throw new Error(`GitHub API returned ${res.status} for ${url}: ${await res.text()}`);
    const batch = (await res.json()) as GitHubRepo[];
    repos.push(...batch);
    if (batch.length < PER_PAGE) return repos;
  }
}

export function githubRepos(user: string): Loader {
  return {
    name: 'github-repos',
    load: async ({ store, parseData, logger }) => {
      let repos: GitHubRepo[];
      try {
        repos = (await fetchRepos(user)).filter((repo) => !repo.fork && !repo.archived);
      } catch (error) {
        // Offline dev keeps the last cached repos; an empty store (e.g. CI) must fail the build.
        if (store.keys().length === 0) throw error;
        logger.warn(`Using cached repositories: ${(error as Error).message}`);
        return;
      }

      store.clear();
      for (const repo of repos) {
        const id = repo.name.toLowerCase();
        const data = await parseData({
          id,
          data: {
            name: repo.name,
            description: repo.description ?? undefined,
            url: repo.html_url,
            language: repo.language ?? undefined,
            stars: repo.stargazers_count,
            topics: repo.topics ?? [],
            updatedAt: repo.pushed_at,
          },
        });
        store.set({ id, data });
      }
      logger.info(`Loaded ${repos.length} repositories for ${user}`);
    },
  };
}

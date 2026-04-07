export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
  topics: string[];
}

const HIGHLIGHTED_REPOS = ["uniflex", "polkadot", "hedera", "aegis-underwriter"];

export async function fetchGitHubRepos(): Promise<GitHubRepo[]> {
  const res = await fetch("https://api.github.com/users/isithore002/repos?per_page=100&sort=updated");
  if (!res.ok) throw new Error("Failed to fetch repos");
  const repos: GitHubRepo[] = await res.json();
  return repos
    .filter((r) => !r.fork)
    .sort((a, b) => {
      const aHighlighted = HIGHLIGHTED_REPOS.includes(a.name.toLowerCase());
      const bHighlighted = HIGHLIGHTED_REPOS.includes(b.name.toLowerCase());
      if (aHighlighted && !bHighlighted) return -1;
      if (!aHighlighted && bHighlighted) return 1;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
}

export function isHighlighted(name: string): boolean {
  return HIGHLIGHTED_REPOS.includes(name.toLowerCase());
}

export interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  avatar_url: string;
  bio: string | null;
}

export async function fetchGitHubUser(): Promise<GitHubUser> {
  const res = await fetch("https://api.github.com/users/isithore002");
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

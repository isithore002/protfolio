import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Star, ExternalLink, GitBranch } from "lucide-react";
import { fetchGitHubRepos, isHighlighted } from "@/lib/github";
import { formatDistanceToNow } from "date-fns";

const langColors: Record<string, string> = {
  Solidity: "bg-yellow-500",
  TypeScript: "bg-blue-500",
  JavaScript: "bg-yellow-400",
  Rust: "bg-orange-500",
  Python: "bg-green-500",
  Go: "bg-cyan-500",
};

export default function GitHubRepos() {
  const { data: repos, isLoading, error } = useQuery({
    queryKey: ["github-repos"],
    queryFn: fetchGitHubRepos,
    staleTime: 5 * 60 * 1000,
  });

  return (
    <section id="github" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">Open Source</p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text">GitHub Repositories</h2>
        </motion.div>

        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-card rounded-xl p-6 animate-pulse h-44" />
            ))}
          </div>
        )}

        {error && (
          <p className="text-destructive text-center">Failed to load repositories.</p>
        )}

        {repos && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {repos.slice(0, 12).map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className={`glass-card rounded-xl p-5 flex flex-col gap-3 group transition-shadow duration-300 ${
                  isHighlighted(repo.name) ? "glow-primary border border-primary/20" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GitBranch size={14} className="text-primary" />
                    <span className="font-mono font-semibold text-foreground text-sm">{repo.name}</span>
                    {isHighlighted(repo.name) && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/15 text-primary font-mono">
                        pinned
                      </span>
                    )}
                  </div>
                  <ExternalLink size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                  {repo.description || "No description"}
                </p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  {repo.language && (
                    <span className="flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${langColors[repo.language] || "bg-muted-foreground"}`} />
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star size={12} /> {repo.stargazers_count}
                  </span>
                  <span className="ml-auto">
                    {formatDistanceToNow(new Date(repo.updated_at), { addSuffix: true })}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

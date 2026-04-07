import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { fetchGitHubUser, fetchGitHubRepos } from "@/lib/github";
import { Users, BookOpen, Star, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function GitHubStats() {
  const { data: user } = useQuery({
    queryKey: ["github-user"],
    queryFn: fetchGitHubUser,
    staleTime: 5 * 60 * 1000,
  });

  const { data: repos } = useQuery({
    queryKey: ["github-repos"],
    queryFn: fetchGitHubRepos,
    staleTime: 5 * 60 * 1000,
  });

  const totalStars = repos?.reduce((sum, r) => sum + r.stargazers_count, 0) ?? 0;
  const languages = repos
    ? [...new Set(repos.map((r) => r.language).filter(Boolean))]
    : [];

  const stats = [
    { label: "Repositories", value: user?.public_repos ?? "—", icon: BookOpen },
    { label: "Followers", value: user?.followers ?? "—", icon: Users },
    { label: "Total Stars", value: totalStars, icon: Star },
    {
      label: "Member Since",
      value: user ? format(new Date(user.created_at), "yyyy") : "—",
      icon: Calendar,
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">Stats</p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text">Live GitHub Stats</h2>
        </motion.div>

        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl p-6 text-center hover:glow-primary transition-shadow duration-300"
            >
              <s.icon size={20} className="mx-auto text-primary mb-3" />
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground font-mono mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Contribution graph embed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-xl p-6 overflow-hidden"
        >
          <h3 className="text-sm font-mono text-muted-foreground mb-4">Contribution Activity</h3>
          <img
            src="https://ghchart.rshah.org/40c9a2/isithore002"
            alt="GitHub Contribution Graph"
            className="w-full rounded opacity-80 hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        </motion.div>

        {/* Languages */}
        {languages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-wrap gap-2 justify-center"
          >
            {languages.slice(0, 10).map((lang) => (
              <span
                key={lang}
                className="text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground font-mono"
              >
                {lang}
              </span>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

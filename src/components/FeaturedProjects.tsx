import { motion } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";

interface Project {
  title: string;
  event: string;
  badge: string;
  problem: string;
  solution: string;
  stack: string[];
  innovation: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "Uniflex",
    event: "ETH HackMoney 2026",
    badge: "🏆 ENS Winner",
    problem: "Fragmented identity across chains making DeFi interactions cumbersome.",
    solution: "Unified ENS-powered identity layer enabling seamless multi-chain DeFi access.",
    stack: ["Solidity", "ENS", "React", "Ethers.js", "Hardhat"],
    innovation: "Cross-chain identity resolution with ENS subdomains for DeFi protocols.",
  },
  {
    title: "AutoFI Nexus",
    event: "ETH Global 2025",
    badge: "🚀 ETH Global",
    problem: "Manual yield farming requires constant monitoring and high gas costs.",
    solution: "Automated DeFi yield optimizer that rebalances across protocols in real-time.",
    stack: ["Solidity", "Chainlink", "Next.js", "The Graph"],
    innovation: "AI-driven yield prediction combined with gasless meta-transactions.",
  },
  {
    title: "Aegis Underwriter",
    event: "Tether Hackathon",
    badge: "⚡ Tether Hack",
    problem: "Lack of transparent, decentralized insurance for stablecoin holders.",
    solution: "On-chain underwriting protocol for USDT-backed parametric insurance.",
    stack: ["Solidity", "Hedera", "USDT", "Node.js"],
    innovation: "Parametric triggers using oracle data for instant stablecoin claim payouts.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">Portfolio</p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text">Featured Projects</h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((p) => (
            <motion.div
              key={p.title}
              variants={item}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-card rounded-xl p-6 flex flex-col gap-4 group hover:glow-primary transition-shadow duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-primary/10 text-primary">
                  {p.badge}
                </span>
                <Trophy size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>

              <h3 className="text-xl font-bold text-foreground">{p.title}</h3>
              <p className="text-xs font-mono text-muted-foreground">{p.event}</p>

              <div className="space-y-3 flex-1">
                <div>
                  <p className="text-xs uppercase text-primary/70 font-mono mb-1">Problem</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.problem}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-primary/70 font-mono mb-1">Solution</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.solution}</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-primary/70 font-mono mb-1">Key Innovation</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.innovation}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/50">
                {p.stack.map((s) => (
                  <span key={s} className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import {
  Code2, FileCode, Braces, Server, Database, Globe,
  GitBranch, Github, Terminal
} from "lucide-react";

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface Category {
  title: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <Code2 size={28} /> },
      { name: "Next.js", icon: <FileCode size={28} /> },
      { name: "TypeScript", icon: <Braces size={28} /> },
    ],
  },
  {
    title: "Smart Contracts",
    skills: [
      { name: "Solidity", icon: <FileCode size={28} /> },
      { name: "Hardhat", icon: <Terminal size={28} /> },
      { name: "Foundry", icon: <Server size={28} /> },
    ],
  },
  {
    title: "Chains",
    skills: [
      { name: "Ethereum", icon: <Globe size={28} /> },
      { name: "Polkadot", icon: <Globe size={28} /> },
      { name: "Hedera", icon: <Globe size={28} /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <GitBranch size={28} /> },
      { name: "GitHub", icon: <Github size={28} /> },
      { name: "Node.js", icon: <Server size={28} /> },
    ],
  },
];

export default function TechStack() {
  return (
    <section id="stack" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            My <span className="text-primary">Skills</span>
          </h2>
        </motion.div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
            >
              <p className="text-primary font-mono text-sm mb-3 tracking-widest">{cat.title}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cat.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    whileHover={{ scale: 1.03, borderColor: "hsl(168 80% 50%)" }}
                    className="flex flex-col items-center gap-3 py-6 rounded-xl border border-border bg-card hover:border-primary transition-colors cursor-default"
                  >
                    <span className="text-primary">{skill.icon}</span>
                    <span className="text-sm text-foreground font-medium">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

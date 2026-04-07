import { motion } from "framer-motion";

interface Category {
  title: string;
  items: string[];
  icon: string;
}

const categories: Category[] = [
  {
    title: "Smart Contracts",
    icon: "📜",
    items: ["Solidity", "Hardhat", "Foundry", "OpenZeppelin", "Chainlink"],
  },
  {
    title: "Chains",
    icon: "⛓️",
    items: ["Ethereum", "Polkadot", "Hedera", "Polygon", "Arbitrum"],
  },
  {
    title: "Frontend",
    icon: "🖥️",
    items: ["React", "Next.js", "TypeScript", "Ethers.js", "Wagmi"],
  },
  {
    title: "Backend & Tools",
    icon: "⚙️",
    items: ["Node.js", "The Graph", "IPFS", "PostgreSQL", "Docker"],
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
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">Technologies</p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text">Tech Stack</h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-xl p-6 hover:glow-primary transition-shadow duration-300"
            >
              <div className="text-2xl mb-3">{cat.icon}</div>
              <h3 className="font-bold text-foreground mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-lg bg-muted text-muted-foreground font-mono hover:text-primary hover:bg-primary/10 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

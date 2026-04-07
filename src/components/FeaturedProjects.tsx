import { motion } from "framer-motion";
import projectUniflex from "@/assets/project-uniflex.jpg";
import projectAutofi from "@/assets/project-autofi.jpg";
import projectAegis from "@/assets/project-aegis.jpg";

interface Project {
  title: string;
  description: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Uniflex",
    description: "ENS-powered unified DeFi identity layer — ETH HackMoney 2026 Winner.",
    image: projectUniflex,
  },
  {
    title: "AutoFI Nexus",
    description: "AI-driven automated DeFi yield optimizer — ETH Global 2025.",
    image: projectAutofi,
  },
  {
    title: "Aegis Underwriter",
    description: "USDT-backed parametric insurance protocol — Tether Hackathon Finalist.",
    image: projectAegis,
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
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold">
            Latest <span className="text-primary">Projects</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto"
        >
          {projects.map((p) => (
            <motion.div
              key={p.title}
              variants={item}
              whileHover={{ y: -6 }}
              className="rounded-xl border border-border bg-card p-6 flex flex-col items-center text-center gap-4 hover:border-primary transition-colors group"
            >
              <h3 className="text-lg font-bold text-primary">{p.title}</h3>
              <div className="w-full h-40 rounded-lg overflow-hidden border border-border">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

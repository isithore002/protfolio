import { motion } from "framer-motion";
import { Trophy, Calendar } from "lucide-react";

interface Event {
  title: string;
  date: string;
  description: string;
  badge?: string;
}

const events: Event[] = [
  {
    title: "ETH HackMoney 2026",
    date: "2026",
    description: "Won the ENS track with Uniflex — a unified DeFi identity layer.",
    badge: "Winner 🏆",
  },
  {
    title: "ETH Online 2025",
    date: "2025",
    description: "Built AutoFI Nexus — an automated DeFi yield optimizer using AI-driven predictions.",
  },
  {
    title: "Polkadot Hackathon",
    date: "2025",
    description: "Developed cross-chain parachain tooling for seamless Substrate integration.",
  },
  {
    title: "Hedera Hackathon",
    date: "2025",
    description: "Created a Hedera-native DeFi lending protocol with instant finality.",
  },
  {
    title: "Tether Hackathon",
    date: "2024",
    description: "Built Aegis Underwriter — parametric insurance backed by USDT reserves.",
    badge: "Finalist",
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest uppercase">Journey</p>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text">Hackathon Timeline</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-10">
            {events.map((ev, i) => (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-2.5 md:left-4.5 top-1 w-3 h-3 rounded-full bg-primary glow-primary" />

                <div className="glass-card rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                      <Calendar size={12} /> {ev.date}
                    </span>
                    {ev.badge && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">
                        {ev.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-foreground mb-1">{ev.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{ev.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

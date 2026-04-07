import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Instagram, FileDown } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const socials = [
  { icon: Github, href: "https://github.com/isithore002" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px] animate-pulse-glow" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-left"
          >
            <p className="text-primary font-mono text-base mb-3">Hello, It's Me</p>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-3 uppercase tracking-tight">
              ISITHORE
            </h1>
            <p className="text-xl md:text-2xl text-foreground mb-4">
              And I'm a <span className="text-primary font-bold">Web3 Developer</span>
            </p>
            <p className="text-sm text-muted-foreground max-w-md mb-8 leading-relaxed">
              I specialize in building decentralized applications and DeFi protocols across multiple chains.
              My mission is to bring the decentralized future to life with elegant and efficient code.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mb-8">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.15 }}
                  className="w-10 h-10 rounded-full border border-primary text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <s.icon size={16} />
                </motion.a>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://drive.google.com/uc?export=download&id=1b3mvHZ6I20HoHiUo7TQCpCvGVnQnO6H6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-primary-foreground bg-primary hover:brightness-110 transition-all glow-primary"
            >
              <FileDown size={16} />
              Download CV
            </a>
          </motion.div>

          {/* Right - Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[3px] border-primary overflow-hidden glow-primary">
              <img
                src={profilePhoto}
                alt="Isithore S"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

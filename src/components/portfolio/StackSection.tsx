import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const techStack = [
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "🔷" },
  { name: "Next.js", icon: "▲" },
  { name: "Framer Motion", icon: "🎯" },
  { name: "Three.js", icon: "🌐" },
  { name: "Node.js", icon: "🟢" },
  { name: "GraphQL", icon: "💜" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "WebGL", icon: "🎨" },
  { name: "Tailwind CSS", icon: "💨" },
  { name: "Figma", icon: "🖌️" },
  { name: "Rust", icon: "🦀" },
  { name: "Docker", icon: "🐳" },
  { name: "AWS", icon: "☁️" },
  { name: "Vercel", icon: "▲" },
  { name: "D3.js", icon: "📊" },
];

// Duplicate for seamless loop
const allTech = [...techStack, ...techStack];

export default function StackSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="stack"
      ref={ref}
      className="py-32 overflow-hidden"
      style={{ background: "#0A0A0A" }}
    >
      {/* Header */}
      <div className="px-6 md:px-12 lg:px-24 max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-6 h-px bg-[#E8FF47]" />
          <span
            className="text-[#E8FF47] text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Tech Stack
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(3rem,7vw,6rem)] font-black leading-none tracking-tight"
          style={{ fontFamily: "Syne, sans-serif", color: "#F0EDE6" }}
        >
          Tools &{" "}
          <span className="text-[#E8FF47]">Stack</span>
        </motion.h2>
      </div>

      {/* Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative"
      >
        {/* Edge fades */}
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(90deg, #0A0A0A, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: "linear-gradient(270deg, #0A0A0A, transparent)" }}
        />

        {/* First row — left to right */}
        <div className="overflow-hidden mb-4">
          <div className="marquee-track flex gap-4 w-max">
            {allTech.map((tech, i) => (
              <TechPill key={i} tech={tech} />
            ))}
          </div>
        </div>

        {/* Second row — right to left */}
        <div className="overflow-hidden">
          <div
            className="marquee-track flex gap-4 w-max"
            style={{ animationDirection: "reverse", animationDuration: "30s" }}
          >
            {[...allTech].reverse().map((tech, i) => (
              <TechPill key={i} tech={tech} variant="outline" />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function TechPill({
  tech,
  variant = "filled",
}: {
  tech: { name: string; icon: string };
  variant?: "filled" | "outline";
}) {
  return (
    <div
      className="flex items-center gap-3 px-6 py-3 rounded-full whitespace-nowrap transition-all duration-300 hover:scale-105"
      style={
        variant === "filled"
          ? {
              background: "rgba(240,237,230,0.05)",
              border: "1px solid rgba(240,237,230,0.1)",
              color: "#F0EDE6",
            }
          : {
              background: "rgba(232,255,71,0.05)",
              border: "1px solid rgba(232,255,71,0.15)",
              color: "#F0EDE6",
            }
      }
    >
      <span className="text-lg">{tech.icon}</span>
      <span
        className="text-sm font-medium"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {tech.name}
      </span>
    </div>
  );
}

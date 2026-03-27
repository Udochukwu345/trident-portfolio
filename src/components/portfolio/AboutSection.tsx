import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  };

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "#0E0E0E" }}
    >
      {/* Section label */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex items-center gap-3 mb-16"
      >
        <div className="w-6 h-px bg-[#E8FF47]" />
        <span
          className="text-[#E8FF47] text-xs tracking-[0.4em] uppercase"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          About
        </span>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Pull quote */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          <div
            className="text-6xl text-[#E8FF47] opacity-20 absolute -top-8 -left-4 leading-none select-none"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            "
          </div>
          <p
            className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight tracking-tight"
            style={{ fontFamily: "Syne, sans-serif", color: "#F0EDE6" }}
          >
            I build things that{" "}
            <span className="text-[#E8FF47]">feel alive</span> — not just look good.
          </p>
        </motion.div>

        {/* Right: Bio */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-6"
        >
          <p
            className="text-lg leading-relaxed opacity-70"
            style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
          >
            I'm a full-stack developer and motion designer based in San Francisco.
            With 6+ years of experience crafting digital products, I bridge the gap
            between engineering precision and creative expression.
          </p>
          <p
            className="text-lg leading-relaxed opacity-70"
            style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
          >
            My work lives at the intersection of code and craft — from real-time
            data visualizations to immersive interactive experiences that push what
            the browser can do.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
            {[
              { value: "6+", label: "Years Exp." },
              { value: "40+", label: "Projects" },
              { value: "12", label: "Clients" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                custom={3 + i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <div
                  className="text-3xl font-black text-[#E8FF47]"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-sm opacity-50 mt-1"
                  style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
                >
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="mt-32 h-px max-w-7xl mx-auto" style={{ background: "linear-gradient(90deg, transparent, rgba(240,237,230,0.1), transparent)" }} />
    </section>
  );
}

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const name = "CHIKERE UDOCHUKWU VICTOR";
const taglines = [
  "Result Driven Front End Developer",
  "UI Engineer",
  "React Specialist",
  "Digital Craftsman",
];

function TypewriterTagline() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const taglineIndex = useRef(0);
  const charIndex = useRef(0);
  const isDeleting = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const type = () => {
      const current = taglines[taglineIndex.current];
      const container = containerRef.current;
      if (!container) return;

      if (!isDeleting.current) {
        container.textContent = current.slice(0, charIndex.current + 1);
        charIndex.current++;
        if (charIndex.current === current.length) {
          isDeleting.current = true;
          timeoutRef.current = setTimeout(type, 2000);
          return;
        }
      } else {
        container.textContent = current.slice(0, charIndex.current - 1);
        charIndex.current--;
        if (charIndex.current === 0) {
          isDeleting.current = false;
          taglineIndex.current = (taglineIndex.current + 1) % taglines.length;
        }
      }

      timeoutRef.current = setTimeout(type, isDeleting.current ? 60 : 100);
    };

    timeoutRef.current = setTimeout(type, 2500);
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <span
      ref={containerRef}
      className="text-[#E8FF47]"
      style={{ fontFamily: "Manrope, sans-serif" }}
    />
  );
}

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const chars = name.split("");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.3,
      },
    },
  };

  const charVariants = {
    hidden: { clipPath: "inset(0 0 100% 0)", y: 60, opacity: 0 },
    visible: {
      clipPath: "inset(0 0 0% 0)",
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      ref={ref}
      id="hero"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "#0E0E0E" }}
    >
      {/* Mesh gradient background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="mesh-orb absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
            style={{
              background: "radial-gradient(circle, #E8FF47 0%, transparent 70%)",
              top: "10%",
              left: "15%",
            }}
          />
          <div
            className="mesh-orb-2 absolute w-[500px] h-[500px] rounded-full opacity-10 blur-[100px]"
            style={{
              background: "radial-gradient(circle, #7B61FF 0%, transparent 70%)",
              top: "40%",
              right: "10%",
            }}
          />
          <div
            className="mesh-orb-3 absolute w-[400px] h-[400px] rounded-full opacity-15 blur-[80px]"
            style={{
              background: "radial-gradient(circle, #FF6B35 0%, transparent 70%)",
              bottom: "20%",
              left: "40%",
            }}
          />
        </div>
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(240,237,230,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(240,237,230,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6"
        style={{ y: textY, opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-[#E8FF47]" />
          <span
            className="text-[#E8FF47] text-sm tracking-[0.3em] uppercase"
            style={{ fontFamily: "Manrope, sans-serif" }}
          >
            Portfolio 2024
          </span>
          <div className="w-8 h-px bg-[#E8FF47]" />
        </motion.div>

        {/* Name reveal */}
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-[clamp(1.6rem,4.5vw,4rem)] font-black leading-none tracking-tight mb-6 overflow-hidden"
          style={{ fontFamily: "Syne, sans-serif", color: "#F0EDE6" }}
        >
          {chars.map((char, i) =>
            char === " " ? (
              <span key={i}>&nbsp;</span>
            ) : (
              <motion.span
                key={i}
                variants={charVariants}
                className="inline-block"
              >
                {char}
              </motion.span>
            )
          )}
        </motion.h1>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex items-center justify-center gap-3 text-sm md:text-base mb-12"
          style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
        >
          <span className="opacity-40">/</span>
          <TypewriterTagline />
          <span className="blink text-[#E8FF47] text-2xl">|</span>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={() => {
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            variant="primary"
          >
            View Work
          </MagneticButton>
          <MagneticButton
            onClick={() => {
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            variant="outline"
          >
            Get in Touch
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-xs tracking-widest uppercase opacity-40"
          style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-[#F0EDE6]/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}

function MagneticButton({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline";
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
    ref.current.style.transition = "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
  };

  return (
    <button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`
        px-8 py-4 rounded-full text-sm font-medium tracking-wide
        transition-all duration-200
        ${
          variant === "primary"
            ? "bg-[#E8FF47] text-[#0E0E0E] hover:bg-[#d4eb3a] hover:scale-105"
            : "border border-[#F0EDE6]/30 text-[#F0EDE6] hover:border-[#F0EDE6]/60"
        }
      `}
      style={{ fontFamily: "Manrope, sans-serif", transitionProperty: "background, color, border-color, transform" }}
    >
      {children}
    </button>
  );
}

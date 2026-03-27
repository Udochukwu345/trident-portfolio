import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export default function ContactSection() {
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
      id="contact"
      ref={ref}
      className="py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "#0E0E0E" }}
    >
      <div className="max-w-7xl mx-auto">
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
            Contact
          </span>
        </motion.div>

        {/* Large heading */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-12"
        >
          <h2
            className="text-[clamp(3rem,9vw,8rem)] font-black leading-none tracking-tight mb-6"
            style={{ fontFamily: "Syne, sans-serif", color: "#F0EDE6" }}
          >
            Let's Build
            <br />
            <span className="text-[#E8FF47]">Together.</span>
          </h2>
          <p
            className="text-lg opacity-50 max-w-lg"
            style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
          >
            Have a project in mind? I'm always open to discussing product design work or partnership opportunities.
          </p>
        </motion.div>

        {/* Email link */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <a
            href="mailto:hello@alexmorgan.dev"
            className="group inline-flex items-center gap-4 relative"
          >
            <span
              className="text-2xl md:text-4xl font-semibold sweep-underline"
              style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
            >
              hello@alexmorgan.dev
            </span>
            <motion.div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "#E8FF47" }}
              whileHover={{ scale: 1.2, rotate: 45 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ArrowUpRight size={18} color="#0E0E0E" />
            </motion.div>
          </a>
        </motion.div>

        {/* Divider + Social links */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex items-center justify-between flex-wrap gap-8 pt-10 border-t border-white/10"
        >
          <span
            className="text-sm opacity-30"
            style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
          >
            © 2024 Alex Morgan. Designed & built with ♥
          </span>

          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, label, href }) => (
              <SocialIcon key={label} Icon={Icon} label={label} href={href} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom accent */}
      <div
        className="fixed bottom-0 left-0 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #E8FF47, transparent)" }}
      />
    </section>
  );
}

function SocialIcon({
  Icon,
  label,
  href,
}: {
  Icon: React.ElementType;
  label: string;
  href: string;
}) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -4, scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:border-[#E8FF47]/50 transition-colors"
    >
      <Icon size={16} color="#F0EDE6" />
    </motion.a>
  );
}

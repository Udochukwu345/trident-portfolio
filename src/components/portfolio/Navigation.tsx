import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["about", "projects", "stack", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div
        className={`
          flex items-center gap-1 px-3 py-2 rounded-full border border-white/10
          transition-all duration-500
          ${scrolled
            ? "bg-[#0E0E0E]/80 backdrop-blur-xl border-white/10"
            : "bg-[#1a1a1a]/60 backdrop-blur-md"
          }
        `}
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.href.replace("#", "");
          return (
            <button
              key={item.href}
              onClick={() => handleClick(item.href)}
              className="relative px-4 py-1.5 rounded-full text-sm font-manrope font-medium transition-colors duration-200"
              style={{
                color: isActive ? "#0E0E0E" : "#F0EDE6",
                fontFamily: "Manrope, sans-serif",
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-full"
                  style={{ background: "#E8FF47" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}

        <div className="w-px h-4 bg-white/10 mx-1" />

        <button
          onClick={() => handleClick("#contact")}
          className="px-4 py-1.5 rounded-full text-sm font-medium bg-[#E8FF47] text-[#0E0E0E] hover:bg-[#d4eb3a] transition-colors duration-200"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Hire Me
        </button>
      </div>
    </motion.nav>
  );
}

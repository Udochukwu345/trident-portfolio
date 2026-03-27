import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl: string;
  repoUrl: string;
  size: "large" | "medium" | "tall";
  accent: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Kinetic Dashboard",
    category: "Web App",
    description: "Real-time analytics platform with motion-rich data visualization",
    longDescription:
      "A comprehensive analytics dashboard built with React and D3.js, featuring real-time data streams, animated chart transitions, and a highly customizable widget system. Handles millions of data points with smooth 60fps animations.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    tags: ["React", "D3.js", "WebSocket", "TypeScript", "Framer Motion"],
    liveUrl: "#",
    repoUrl: "#",
    size: "large",
    accent: "#E8FF47",
  },
  {
    id: 2,
    title: "Neon Commerce",
    category: "E-Commerce",
    description: "High-conversion storefront with cinematic product reveals",
    longDescription:
      "A luxury e-commerce experience featuring scroll-triggered 3D product rotations, hover-based color switching, and a one-click checkout flow that reduced cart abandonment by 34%.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    tags: ["Next.js", "Three.js", "Stripe", "Prisma"],
    liveUrl: "#",
    repoUrl: "#",
    size: "medium",
    accent: "#FF6B35",
  },
  {
    id: 3,
    title: "Pulse Music",
    category: "Audio App",
    description: "Generative music visualizer reacting to audio frequencies",
    longDescription:
      "A browser-based music visualizer leveraging the Web Audio API to generate real-time, beat-reactive canvas animations. Features a custom GLSL shader pipeline for fluid, trippy visual effects.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
    tags: ["Web Audio API", "WebGL", "GLSL", "Canvas"],
    liveUrl: "#",
    repoUrl: "#",
    size: "tall",
    accent: "#7B61FF",
  },
  {
    id: 4,
    title: "Orbital CMS",
    category: "SaaS",
    description: "Headless CMS with a visual drag-and-drop page builder",
    longDescription:
      "A fully-featured headless CMS with a drag-and-drop page builder, real-time collaboration, and a plugin ecosystem. Used by 200+ content teams worldwide.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    tags: ["Node.js", "GraphQL", "PostgreSQL", "React DnD"],
    liveUrl: "#",
    repoUrl: "#",
    size: "medium",
    accent: "#00D4AA",
  },
  {
    id: 5,
    title: "Ghost Protocol",
    category: "Security",
    description: "End-to-end encrypted messaging with ephemeral sessions",
    longDescription:
      "A privacy-first messaging application with end-to-end encryption using the Signal protocol, ephemeral message sessions, and a minimal, distraction-free UI designed for high-stakes communication.",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80",
    tags: ["Rust", "Signal Protocol", "WebRTC", "React Native"],
    liveUrl: "#",
    repoUrl: "#",
    size: "medium",
    accent: "#E8FF47",
  },
];

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: (p: Project) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  const sizeClass = {
    large: "col-span-1 md:col-span-2 row-span-1",
    medium: "col-span-1 row-span-1",
    tall: "col-span-1 row-span-2",
  }[project.size];

  const heightClass = {
    large: "h-[380px]",
    medium: "h-[280px]",
    tall: "h-[580px]",
  }[project.size];

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`${sizeClass} group relative overflow-hidden rounded-2xl ${heightClass}`}
      style={{
        boxShadow: hovered ? `6px 6px 0px ${project.accent}` : "none",
        transition: "box-shadow 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={() => onClick(project)}
      data-cursor-hover
    >
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="w-full h-full"
          animate={{ scale: hovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Overlay */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: hovered
            ? `linear-gradient(135deg, ${project.accent}22 0%, rgba(14,14,14,0.7) 100%)`
            : "linear-gradient(135deg, rgba(14,14,14,0.2) 0%, rgba(14,14,14,0.8) 100%)",
        }}
        transition={{ duration: 0.4 }}
      />

      {/* Parallax overlay with cursor */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, ${project.accent}15 0%, transparent 60%)`,
          }}
        />
      )}

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-between">
        {/* Top */}
        <div className="flex items-start justify-between">
          <span
            className="text-xs tracking-widest uppercase px-3 py-1 rounded-full border"
            style={{
              fontFamily: "Manrope, sans-serif",
              color: project.accent,
              borderColor: `${project.accent}40`,
              background: `${project.accent}15`,
            }}
          >
            {project.category}
          </span>
          <motion.div
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
            transition={{ duration: 0.2 }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: project.accent }}
          >
            <ExternalLink size={14} color="#0E0E0E" />
          </motion.div>
        </div>

        {/* Bottom — title slides up on hover */}
        <div className="overflow-hidden">
          <motion.div
            animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0.7 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p
              className="text-sm opacity-60 mb-2"
              style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
            >
              {project.description}
            </p>
          </motion.div>
          <h3
            className="text-2xl md:text-3xl font-bold leading-tight"
            style={{ fontFamily: "Bricolage Grotesque, sans-serif", color: "#F0EDE6" }}
          >
            {project.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-6"
      onClick={onClose}
    >
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-[#0E0E0E]/80 backdrop-blur-md" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl overflow-hidden"
        style={{ background: "#161616", border: "1px solid rgba(240,237,230,0.1)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero image */}
        <div className="relative h-72 md:h-96 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #161616 0%, transparent 60%)" }} />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center bg-[#0E0E0E]/60 backdrop-blur-md border border-white/10 hover:border-white/30 transition-colors"
          >
            <X size={18} color="#F0EDE6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <span
                className="text-xs tracking-widest uppercase mb-3 block"
                style={{ fontFamily: "Manrope, sans-serif", color: project.accent }}
              >
                {project.category}
              </span>
              <h2
                className="text-4xl md:text-5xl font-bold"
                style={{ fontFamily: "Bricolage Grotesque, sans-serif", color: "#F0EDE6" }}
              >
                {project.title}
              </h2>
            </div>
          </div>

          <p
            className="text-lg leading-relaxed opacity-70 mb-8"
            style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
          >
            {project.longDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-1.5 rounded-full text-sm font-medium"
                style={{
                  fontFamily: "Manrope, sans-serif",
                  background: `${project.accent}15`,
                  color: project.accent,
                  border: `1px solid ${project.accent}30`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4">
            <a
              href={project.liveUrl}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:scale-105"
              style={{
                fontFamily: "Manrope, sans-serif",
                background: project.accent,
                color: "#0E0E0E",
              }}
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
            <a
              href={project.repoUrl}
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-white/20 hover:border-white/40 transition-colors"
              style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
            >
              <Github size={16} />
              Repository
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      ref={ref}
      className="py-32 px-6 md:px-12 lg:px-24"
      style={{ background: "#0E0E0E" }}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto">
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
            Projects
          </span>
        </motion.div>

        <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-[clamp(3rem,7vw,6rem)] font-black leading-none tracking-tight"
            style={{ fontFamily: "Syne, sans-serif", color: "#F0EDE6" }}
          >
            Selected<br />
            <span className="text-[#E8FF47]">Work</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-xs text-sm opacity-50"
            style={{ fontFamily: "Manrope, sans-serif", color: "#F0EDE6" }}
          >
            A curated collection of projects that showcase craft, performance, and creative problem-solving.
          </motion.p>
        </div>

        {/* Bento grid */}
        {isInView && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
            {projects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

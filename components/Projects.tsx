"use client";

import { Container } from "@/components/Container";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Brain, TrendingUp, ShoppingBag, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type IconFn = (props: { size?: number; color?: string; style?: React.CSSProperties; className?: string }) => React.ReactNode;

interface Project {
  id: string; title: string; subtitle: string; description: string;
  features: string[]; tags: string[]; gradient: string;
  icon: IconFn; iconColor: string; github: string; demo: string;
}

const projects: Project[] = [
  {
    id: "studymate", title: "StudyMate", subtitle: "AI Powered Study Assistant",
    description: "An intelligent study companion that transforms learning materials into interactive experiences using advanced NLP and AI models.",
    features: ["PDF Q&A", "Quiz Generation", "Sentiment Analysis", "YouTube Summarization"],
    tags: ["Python", "LangChain", "OpenAI", "FastAPI", "React"],
    gradient: "linear-gradient(135deg, rgba(56,189,248,0.15), rgba(14,165,233,0.05))",
    icon: Brain as IconFn, iconColor: "#38BDF8",
    github: "https://github.com/deepakramaswamy2006", demo: "#",
  },
  {
    id: "econai", title: "EconAI", subtitle: "Macroeconomic Trend Predictor",
    description: "A machine learning platform that forecasts macroeconomic trends with interactive dashboards and real-time predictions.",
    features: ["Economic Forecasting", "ML Predictions", "Interactive Dashboard", "Data Viz"],
    tags: ["Python", "TensorFlow", "Pandas", "Plotly", "FastAPI"],
    gradient: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(124,58,237,0.05))",
    icon: TrendingUp as IconFn, iconColor: "#8B5CF6",
    github: "https://github.com/deepakramaswamy2006", demo: "#",
  },
  {
    id: "zepclone", title: "ZepClone", subtitle: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with separate seller and buyer dashboards, authentication, and order management.",
    features: ["Authentication", "Order Processing", "Seller Dashboard", "Buyer Dashboard"],
    tags: ["React", "Node.js", "MongoDB", "Express", "Tailwind"],
    gradient: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(5,150,105,0.05))",
    icon: ShoppingBag as IconFn, iconColor: "#10B981",
    github: "https://github.com/deepakramaswamy2006", demo: "#",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 20 });
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: index * 0.12 }}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", overflow: "hidden", cursor: "default" } as React.CSSProperties}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      whileHover={{ y: -8 }}
      className="glass project-card"
    >
      {/* Thumbnail */}
      <div style={{ position: "relative", height: 160, background: project.gradient, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <div className="bg-grid" style={{ position: "absolute", inset: 0, opacity: 0.4 }} />
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <Icon size={64} color={project.iconColor} style={{ opacity: 0.65 }} />
        </motion.div>
        {Array.from({ length: 5 }, (_, i) => (
          <motion.div key={i}
            style={{ position: "absolute", width: 6, height: 6, borderRadius: "50%", background: project.iconColor, opacity: 0.35,
              left: `${15 + i * 16}%`, top: `${25 + (i % 3) * 25}%` }}
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>

      {/* Body */}
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
        <div>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#F8FAFC", margin: 0 }}>{project.title}</h3>
          <p style={{ fontSize: "0.8rem", fontWeight: 600, color: project.iconColor, margin: "3px 0 0" }}>{project.subtitle}</p>
        </div>
        <p style={{ color: "#94A3B8", fontSize: "0.85rem", lineHeight: 1.6, margin: 0 }}>{project.description}</p>

        {/* Feature tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.features.map(f => (
            <span key={f} style={{ fontSize: "0.7rem", padding: "3px 10px", borderRadius: 999,
              color: project.iconColor, border: `1px solid ${project.iconColor}30`, background: `${project.iconColor}10` }}>
              {f}
            </span>
          ))}
        </div>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.tags.map(t => (
            <span key={t} style={{ fontSize: "0.7rem", padding: "3px 10px", borderRadius: 999,
              color: "#64748B", border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)" }}>
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10, marginTop: "0.25rem" }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer" id={`project-${project.id}-github`}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              padding: "10px 0", borderRadius: 12, fontSize: "0.8rem", fontWeight: 600,
              color: "#CBD5E1", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
              textDecoration: "none", transition: "all 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.09)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.04)"; }}
          >
            <FaGithub size={14} />GitHub
          </a>
          <a href={project.demo} id={`project-${project.id}-demo`}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              padding: "10px 0", borderRadius: 12, fontSize: "0.8rem", fontWeight: 600, color: "#fff",
              background: `linear-gradient(135deg, ${project.iconColor}88, ${project.iconColor}44)`,
              border: `1px solid ${project.iconColor}40`, textDecoration: "none" }}
          >
            <ExternalLink size={14} />Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(56,189,248,0.02), transparent)", pointerEvents: "none" }} />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">What I&apos;ve Built</span>
          <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
          <p style={{ color: "#64748B", fontSize: "0.95rem", marginTop: "0.75rem", maxWidth: 480, margin: "0.75rem auto 0" }}>
            A selection of projects showcasing my skills in AI, ML, and full-stack development.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1.5rem" }} className="projects-grid">
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <a href="https://github.com/deepakramaswamy2006" target="_blank" rel="noopener noreferrer"
            id="view-all-projects" className="btn-outline" style={{ display: "inline-flex" }}>
            <FaGithub size={16} />View All on GitHub
          </a>
        </motion.div>
      </Container>

      <style>{`
        .projects-grid { grid-template-columns: repeat(1, 1fr) !important; }
        @media (min-width: 768px) { .projects-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (min-width: 1100px) { .projects-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </section>
  );
}

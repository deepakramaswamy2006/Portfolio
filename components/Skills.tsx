"use client";

import { Container } from "@/components/Container";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  SiPython, SiCplusplus, SiJavascript, SiHtml5, SiCss,
  SiReact, SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb,
  SiGit, SiGithub, SiCanva,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";

type IconComponent = (props: { size?: number; style?: React.CSSProperties }) => React.ReactNode;

interface Skill { name: string; icon: IconComponent; color: string; }
interface Category { title: string; color: string; skills: Skill[]; dir: "left" | "right"; }

const categories: Category[] = [
  {
    title: "Programming Languages", color: "#38BDF8", dir: "left",
    skills: [
      { name: "Python", icon: SiPython as IconComponent, color: "#3B82F6" },
      { name: "C++", icon: SiCplusplus as IconComponent, color: "#00599C" },
      { name: "Java", icon: FaJava as IconComponent, color: "#F89820" },
      { name: "JavaScript", icon: SiJavascript as IconComponent, color: "#F7DF1E" },
    ],
  },
  {
    title: "Frontend", color: "#8B5CF6", dir: "right",
    skills: [
      { name: "HTML5", icon: SiHtml5 as IconComponent, color: "#E34F26" },
      { name: "CSS3", icon: SiCss as IconComponent, color: "#1572B6" },
      { name: "React", icon: SiReact as IconComponent, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss as IconComponent, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend", color: "#10B981", dir: "left",
    skills: [
      { name: "Node.js", icon: SiNodedotjs as IconComponent, color: "#339933" },
      { name: "Express.js", icon: SiExpress as IconComponent, color: "#FFFFFF" },
      { name: "MongoDB", icon: SiMongodb as IconComponent, color: "#47A248" },
    ],
  },
  {
    title: "Tools", color: "#F59E0B", dir: "right",
    skills: [
      { name: "Git", icon: SiGit as IconComponent, color: "#F05032" },
      { name: "GitHub", icon: SiGithub as IconComponent, color: "#FFFFFF" },
      { name: "VS Code", icon: VscCode as IconComponent, color: "#007ACC" },
      { name: "Canva", icon: SiCanva as IconComponent, color: "#00C4CC" },
    ],
  },
];

function repeat<T>(arr: T[], n: number): T[] {
  return Array.from({ length: n }, () => arr).flat();
}

function MarqueeRow({ skills, dir, speed = 30 }: { skills: Skill[]; dir: "left" | "right"; speed?: number }) {
  const items = repeat(skills, 10);
  return (
    <div className="marquee-fade" style={{ overflow: "hidden", width: "100%" }}>
      <motion.div
        style={{ display: "flex", gap: 12, width: "max-content" }}
        animate={{ x: dir === "left" ? [0, "-50%"] : ["-50%", 0] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
      >
        {items.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <div key={i}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "10px 18px", borderRadius: 12, flexShrink: 0, whiteSpace: "nowrap",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
                cursor: "default", transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.09)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.18)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.09)";
              }}
            >
              <Icon size={17} style={{ color: skill.color, flexShrink: 0 }} />
              <span style={{ fontSize: "0.85rem", fontWeight: 500, color: "#CBD5E1" }}>{skill.name}</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div style={{ position: "absolute", top: 0, left: "25%", width: 280, height: 280, borderRadius: "50%", background: "rgba(56,189,248,0.05)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: 0, right: "25%", width: 280, height: 280, borderRadius: "50%", background: "rgba(139,92,246,0.05)", filter: "blur(60px)", pointerEvents: "none" }} />

      {/* Header inside wrap */}
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">What I Know</span>
          <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
          <p style={{ color: "#64748B", fontSize: "0.95rem", marginTop: "0.75rem" }}>Technologies and tools I work with every day.</p>
        </motion.div>
      </Container>

      {/* Full-width marquee rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {categories.map((cat, ci) => (
          <motion.div key={cat.title}
            initial={{ opacity: 0, x: cat.dir === "left" ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: ci * 0.08 }}
            style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
          >
            {/* Category label — inside Container for alignment */}
            <Container style={{ paddingTop: 0, paddingBottom: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: cat.color, flexShrink: 0 }} />
                <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", color: cat.color }}>
                  {cat.title}
                </span>
                <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${cat.color}40, transparent)` }} />
              </div>
            </Container>
            {/* Marquee — edge to edge */}
            <MarqueeRow skills={cat.skills} dir={cat.dir} speed={28 + ci * 5} />
          </motion.div>
        ))}
      </div>

      {/* Bottom note */}
      <Container style={{ marginTop: "2.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
          className="glass"
          style={{ padding: "1.25rem", textAlign: "center" }}
        >
          <p style={{ color: "#64748B", fontSize: "0.85rem", margin: 0 }}>
            Always learning · Currently exploring{" "}
            <span style={{ color: "#38BDF8", fontWeight: 600 }}>LangChain</span>,{" "}
            <span style={{ color: "#8B5CF6", fontWeight: 600 }}>PyTorch</span> &{" "}
            <span style={{ color: "#10B981", fontWeight: 600 }}>Next.js</span>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

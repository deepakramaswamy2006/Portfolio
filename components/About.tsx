"use client";

import { Container } from "@/components/Container";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { GraduationCap, Cpu, Code2 } from "lucide-react";

const stats = [
  { icon: GraduationCap, label: "College", value: "Sri Eshwar College of Engineering" },
  { icon: Cpu, label: "Specialization", value: "AI & ML" },
  { icon: Code2, label: "Year", value: "2024 – Present" },
];

function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const rotY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 20 });

  return (
    <motion.div
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", padding: "2rem", cursor: "default" } as React.CSSProperties}
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="glass"
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      {/* BG blobs */}
      <div style={{ position: "absolute", top: -80, right: -80, width: 360, height: 360, borderRadius: "50%", background: "rgba(139,92,246,0.05)", filter: "blur(60px)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 360, height: 360, borderRadius: "50%", background: "rgba(56,189,248,0.05)", filter: "blur(60px)", pointerEvents: "none" }} />

      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Who I Am</span>
          <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        </motion.div>

        {/* Content grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "center" }} className="about-grid">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <div style={{ position: "relative" }}>
              <div style={{ position: "relative", width: 240, height: 240, margin: "0 auto" }}>
                {/* Spinning ring */}
                <div style={{
                  position: "absolute", inset: 0, borderRadius: "50%",
                  background: "linear-gradient(135deg, #38BDF8, #8B5CF6, #38BDF8)",
                  padding: 3, animation: "spin 6s linear infinite",
                }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#0F172A" }} />
                </div>
                {/* Initials */}
                <div style={{
                  position: "absolute", inset: 3, borderRadius: "50%",
                  background: "linear-gradient(135deg, #1E293B, #0F172A)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column",
                }}>
                  <div className="gradient-text" style={{ fontSize: "4.5rem", fontWeight: 900, lineHeight: 1 }}>DR</div>
                  <div style={{ fontSize: "0.6rem", color: "#475569", letterSpacing: "0.2em", marginTop: 6 }}>DEEPAK R</div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 3, repeat: Infinity }}
                className="glass"
                style={{ position: "absolute", top: -12, right: -12, padding: "6px 12px", fontSize: "0.75rem", fontWeight: 700, color: "#38BDF8", whiteSpace: "nowrap" }}>
                🤖 AI & ML
              </motion.div>
              <motion.div animate={{ y: [5, -5, 5] }} transition={{ duration: 3.5, repeat: Infinity }}
                className="glass"
                style={{ position: "absolute", bottom: -12, left: -12, padding: "6px 12px", fontSize: "0.75rem", fontWeight: 700, color: "#8B5CF6", whiteSpace: "nowrap" }}>
                💻 Full Stack
              </motion.div>
            </div>
          </motion.div>

          {/* Text card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}
          >
            <TiltCard>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p style={{ color: "#CBD5E1", fontSize: "0.95rem", lineHeight: 1.75, margin: 0 }}>
                  I&apos;m an aspiring{" "}
                  <span style={{ color: "#38BDF8", fontWeight: 600 }}>Software Engineer</span>{" "}
                  with a strong interest in{" "}
                  <span style={{ color: "#8B5CF6", fontWeight: 600 }}>AI, Machine Learning</span>,
                  and <span style={{ color: "#38BDF8", fontWeight: 600 }}>Full-Stack Development</span>.
                </p>
                <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.75, margin: 0 }}>
                  Passionate about solving real-world problems using modern technologies. I enjoy bridging
                  the gap between intelligent systems and elegant user experiences.
                </p>
                <p style={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.75, margin: 0 }}>
                  Currently pursuing my{" "}
                  <span style={{ color: "#F8FAFC", fontWeight: 600 }}>B.E in CSE (AI & ML)</span>{" "}
                  at Sri Eshwar College of Engineering.
                </p>

                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem", marginTop: "0.5rem" }}>
                  {stats.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <motion.div key={s.label}
                        initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                        style={{ padding: "0.75rem", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", display: "flex", flexDirection: "column", gap: 6 }}
                      >
                        <Icon size={14} style={{ color: "#38BDF8" }} />
                        <span style={{ fontSize: "0.6rem", color: "#64748B", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>{s.label}</span>
                        <span style={{ fontSize: "0.7rem", color: "#CBD5E1", fontWeight: 600, lineHeight: 1.3 }}>{s.value}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </Container>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .about-grid { grid-template-columns: 1fr !important; }
        @media (min-width: 1024px) {
          .about-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}

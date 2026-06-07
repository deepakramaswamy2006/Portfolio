"use client";

import { Container } from "@/components/Container";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen, School } from "lucide-react";

type IconComp = (props: { size?: number; color?: string }) => React.ReactNode;

const timeline = [
  {
    id: "college", year: "2024 – Present", title: "B.E CSE (AI & ML)",
    institution: "Sri Eshwar College of Engineering",
    description: "Pursuing B.E in Computer Science & Engineering with specialization in AI & Machine Learning.",
    icon: GraduationCap as IconComp, color: "#38BDF8", side: "right" as const,
  },
  {
    id: "junior", year: "2021 – 2023", title: "Higher Secondary Education",
    institution: "Sri Chaitanya Junior College",
    description: "Completed higher secondary education with a focus on Mathematics, Physics, and Chemistry.",
    icon: BookOpen as IconComp, color: "#8B5CF6", side: "left" as const,
  },
  {
    id: "school", year: "2020 – 2021", title: "Secondary School Certificate",
    institution: "Sai Vivekananda High School",
    description: "Completed secondary education with strong academic performance.",
    icon: School as IconComp, color: "#10B981", side: "right" as const,
  },
];

function EduCard({ item }: { item: typeof timeline[0] }) {
  const Icon = item.icon;
  return (
    <div className="glass" style={{ padding: "1.5rem" }}>
      <span style={{ fontSize: "0.7rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.2em", color: item.color }}>{item.year}</span>
      <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#F8FAFC", margin: "6px 0 4px" }}>{item.title}</h3>
      <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#94A3B8", margin: "0 0 8px" }}>{item.institution}</p>
      <p style={{ fontSize: "0.82rem", color: "#64748B", lineHeight: 1.6, margin: 0 }}>{item.description}</p>
    </div>
  );
}

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 0.8", "end 0.2"] });
  const lineH = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), { stiffness: 80, damping: 20 });

  return (
    <section id="education" className="section">
      <div style={{ position: "absolute", top: "50%", right: 0, width: 240, height: 240, borderRadius: "50%", background: "rgba(56,189,248,0.05)", filter: "blur(60px)", transform: "translateY(-50%)", pointerEvents: "none" }} />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">My Background</span>
          <h2 className="section-title"><span className="gradient-text">Education</span></h2>
        </motion.div>

        {/* Timeline container */}
        <div ref={containerRef} style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
          {/* Animated line (desktop) */}
          <div className="timeline-line-track" style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.06)", transform: "translateX(-50%)" }}>
            <motion.div style={{ width: "100%", height: lineH, background: "linear-gradient(to bottom, #38BDF8, #8B5CF6)", borderRadius: 4 }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {timeline.map((item, i) => {
              const Icon = item.icon;
              const isLeft = item.side === "left";
              return (
                <div key={item.id}>
                  {/* Desktop */}
                  <div className="timeline-desktop" style={{ display: "grid", gridTemplateColumns: "1fr 60px 1fr", alignItems: "center", gap: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "flex-end" }}>
                      {isLeft && (
                        <motion.div
                          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.55, delay: i * 0.1 }}
                          style={{ maxWidth: 320, width: "100%" }}
                        >
                          <EduCard item={item} />
                        </motion.div>
                      )}
                    </div>

                    {/* Center dot */}
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <motion.div
                        initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                        viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.12 }}
                        style={{
                          width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                          background: `${item.color}20`, border: `2px solid ${item.color}`, boxShadow: `0 0 18px ${item.color}40`,
                        }}
                      >
                        <Icon size={18} color={item.color} />
                      </motion.div>
                    </div>

                    <div>
                      {!isLeft && (
                        <motion.div
                          initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.55, delay: i * 0.1 }}
                          style={{ maxWidth: 320 }}
                        >
                          <EduCard item={item} />
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Mobile */}
                  <motion.div
                    className="timeline-mobile"
                    initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.45, delay: i * 0.08 }}
                    style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, paddingTop: 4, flexShrink: 0 }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: `${item.color}20`, border: `2px solid ${item.color}` }}>
                        <Icon size={15} color={item.color} />
                      </div>
                      {i < timeline.length - 1 && <div style={{ width: 1, flex: 1, minHeight: 32, background: "linear-gradient(to bottom, rgba(255,255,255,0.1), transparent)" }} />}
                    </div>
                    <div style={{ flex: 1, paddingBottom: "1.5rem" }}>
                      <EduCard item={item} />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>

      <style>{`
        .timeline-line-track { display: none; }
        .timeline-desktop { display: none !important; }
        .timeline-mobile { display: flex !important; }
        @media (min-width: 768px) {
          .timeline-line-track { display: block !important; }
          .timeline-desktop { display: grid !important; }
          .timeline-mobile { display: none !important; }
        }
      `}</style>
    </section>
  );
}

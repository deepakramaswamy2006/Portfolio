"use client";

import { Container } from "@/components/Container";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Code2, Trophy, Award } from "lucide-react";

const achievements = [
  { id: "leetcode", value: 120, suffix: "+", label: "LeetCode Problems Solved", icon: Code2, color: "#F59E0B", desc: "Algorithmic problem solving", delay: 0 },
  { id: "skillrack", value: 850, suffix: "+", label: "SkillRack Problems Solved", icon: Trophy, color: "#38BDF8", desc: "Competitive programming", delay: 0.1 },
  { id: "certificates", value: 5, suffix: "+", label: "Certificates Earned", icon: Award, color: "#8B5CF6", desc: "Professional certifications", delay: 0.2 },
];

function Counter({ target, suffix, color }: { target: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const step = target / 120;
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(cur));
    }, 1000 / 60);
    return () => clearInterval(t);
  }, [inView, target]);

  return (
    <span ref={ref} style={{ color, fontVariantNumeric: "tabular-nums" }}>
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(139,92,246,0.03), transparent)", pointerEvents: "none" }} />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">What I&apos;ve Achieved</span>
          <h2 className="section-title">My <span className="gradient-text">Achievements</span></h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "1.5rem", maxWidth: 900, margin: "0 auto" }} className="ach-grid">
          {achievements.map(ach => {
            const Icon = ach.icon;
            return (
              <motion.div key={ach.id}
                initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: ach.delay }}
                animate={{ y: [0, -8, 0], transition: { duration: 3 + ach.delay * 2, repeat: Infinity, ease: "easeInOut", delay: ach.delay } }}
                whileHover={{ scale: 1.03 }}
                className="glass"
                style={{ padding: "2.5rem 2rem", textAlign: "center", position: "relative", overflow: "hidden", cursor: "default" }}
              >
                {/* Bottom accent */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(to right, transparent, ${ach.color}60, transparent)` }} />

                {/* Icon */}
                <div style={{ width: 60, height: 60, margin: "0 auto 1.25rem", borderRadius: 16,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: `${ach.color}15`, border: `1.5px solid ${ach.color}30` }}>
                  <Icon size={24} style={{ color: ach.color }} />
                </div>

                {/* Counter */}
                <div style={{ fontSize: "3.5rem", fontWeight: 900, lineHeight: 1, marginBottom: "0.75rem",
                  textShadow: `0 0 40px ${ach.color}40` }}>
                  <Counter target={ach.value} suffix={ach.suffix} color={ach.color} />
                </div>

                <p style={{ color: "#F8FAFC", fontWeight: 700, fontSize: "0.9rem", margin: "0 0 4px" }}>{ach.label}</p>
                <p style={{ color: "#64748B", fontSize: "0.78rem", margin: 0 }}>{ach.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>

      <style>{`
        .ach-grid { grid-template-columns: repeat(1, 1fr) !important; }
        @media (min-width: 640px) { .ach-grid { grid-template-columns: repeat(3, 1fr) !important; } }
      `}</style>
    </section>
  );
}

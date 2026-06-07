"use client";

import dynamic from "next/dynamic";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Download, Mail } from "lucide-react";
import { Container } from "@/components/Container";

const HeroSphere = dynamic(() => import("@/components/three/HeroSphere"), {
  ssr: false,
  loading: () => (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 256, height: 256, borderRadius: "50%", background: "linear-gradient(135deg,rgba(56,189,248,0.2),rgba(139,92,246,0.2))", animation: "pulse 2s ease-in-out infinite" }} />
    </div>
  ),
});

const roles = ["AI & Machine Learning", "Full Stack Development", "Problem Solving"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const id = setInterval(() => setRoleIndex(i => (i + 1) % roles.length), 2500);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const particles = Array.from({ length: 35 }, (_, i) => ({
    id: i,
    x: (i * 137.5) % 100,
    y: (i * 97.3) % 100,
    size: 1.5 + (i % 3),
    delay: i * 0.2,
    dur: 4 + (i % 5),
  }));

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="bg-grid"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Mouse-follow glow */}
      <motion.div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, #38BDF8 0%, #8B5CF6 50%, transparent 70%)",
          opacity: 0.08,
          x: springX,
          y: springY,
          left: "50%",
          top: "50%",
          translateX: "-50%",
          translateY: "-50%",
          pointerEvents: "none",
        }}
      />

      {/* Particles */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {particles.map(p => (
          <motion.div
            key={p.id}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: "#38BDF8",
              opacity: 0.25,
            }}
            animate={{ y: [-8, 8, -8], opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Main layout */}
      <Container style={{ paddingTop: "6rem", paddingBottom: "3rem", position: "relative", zIndex: 10 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "center" }}
          className="hero-grid">
          {/* Left – Text */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8, width: "fit-content",
                padding: "6px 16px", borderRadius: 999,
                border: "1px solid rgba(56,189,248,0.3)", background: "rgba(56,189,248,0.05)",
                color: "#38BDF8", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#38BDF8", display: "inline-block", animation: "pulse 1.5s ease-in-out infinite" }} />
              Available for Opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", margin: 0 }}
            >
              Hi, I&apos;m{" "}
              <span className="gradient-text">Deepak R</span>
            </motion.h1>

            {/* Role rotator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", fontWeight: 700, minHeight: 44 }}
            >
              <span style={{ color: "#F8FAFC" }}>I do</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="gradient-text"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
              style={{ color: "#94A3B8", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 520, margin: 0 }}
            >
              Building intelligent applications and modern web experiences.
              Aspiring AI & ML Engineer with a passion for solving real-world problems.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}
            >
              <a href="#projects" id="hero-view-projects" className="btn-primary">View Projects</a>
              <a href="/Portfolio.pdf" download id="hero-download-resume" className="btn-outline">
                <Download size={16} />Download Resume
              </a>
              <a href="#contact" id="hero-contact" className="btn-outline">
                <Mail size={16} />Contact Me
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              style={{ display: "flex", gap: "1.5rem", fontSize: "0.85rem", color: "#475569" }}
            >
              {[
                { label: "GitHub ↗", href: "https://github.com/deepakramaswamy2006" },
                { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/deepak-ramaswamy-6131ba322/" },
                { label: "LeetCode ↗", href: "https://leetcode.com/u/deepakramaswamy/" },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  style={{ color: "#475569", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#475569")}
                >
                  {l.label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right – 3D Sphere */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: "relative", height: 420, width: "100%" }}
            className="hero-sphere-container"
          >
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
              <div style={{ width: 280, height: 280, borderRadius: "50%", border: "1px solid rgba(56,189,248,0.1)", animation: "spin 20s linear infinite" }} />
              <div style={{ position: "absolute", width: 210, height: 210, borderRadius: "50%", border: "1px solid rgba(139,92,246,0.1)", animation: "spin 15s linear infinite reverse" }} />
            </div>
            <HeroSphere />
          </motion.div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        style={{
          position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          color: "#475569", fontSize: "0.75rem", textDecoration: "none", transition: "color 0.2s",
        }}
        onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
        onMouseLeave={e => (e.currentTarget.style.color = "#475569")}
      >
        <span>Scroll down</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={18} />
        </motion.div>
      </motion.a>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .hero-grid {
          grid-template-columns: 1fr !important;
        }
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .hero-sphere-container {
            height: 540px !important;
          }
        }
      `}</style>
    </section>
  );
}

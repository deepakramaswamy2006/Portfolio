"use client";

import { Container } from "@/components/Container";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa";


const socials = [
  { id: "footer-github", icon: FaGithub, href: "https://github.com/deepakramaswamy2006", label: "GitHub" },
  { id: "footer-linkedin", icon: FaLinkedin, href: "https://www.linkedin.com/in/deepak-ramaswamy-6131ba322/", label: "LinkedIn" },
  { id: "footer-leetcode", icon: SiLeetcode, href: "https://leetcode.com/u/deepakramaswamy/", label: "LeetCode" },
];

const navLinks = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: "relative", borderTop: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(to right, transparent, rgba(56,189,248,0.5), transparent)" }} />

      <Container style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
          {/* Logo */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center" }}>
            <div className="gradient-text" style={{ fontSize: "1.75rem", fontWeight: 900, letterSpacing: "-0.02em" }}>Deepak R</div>
            <p style={{ color: "#64748B", fontSize: "0.85rem", marginTop: 6 }}>AI & ML Engineer · Full Stack Developer</p>
          </motion.div>

          {/* Nav links */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem" }}>
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                style={{ fontSize: "0.85rem", color: "#64748B", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                onMouseLeave={e => (e.currentTarget.style.color = "#64748B")}
              >
                {link}
              </a>
            ))}
          </motion.div>

          {/* Social icons */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            style={{ display: "flex", gap: "1rem" }}>
            {socials.map(s => {
              const Icon = s.icon;
              return (
                <motion.a key={s.id} id={s.id} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={s.label} whileHover={{ scale: 1.15, y: -3 }}
                  className="glass"
                  style={{ width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#94A3B8", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#38BDF8")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#94A3B8")}
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Divider */}
          <div style={{ width: 200, height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.08), transparent)" }} />

          {/* Copyright */}
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            style={{ color: "#475569", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: 6, margin: 0 }}>
            © {year} Deepak R · Made with{" "}
            <Heart size={11} style={{ color: "#F87171", fill: "#F87171" }} /> using Next.js & Tailwind CSS
          </motion.p>
        </div>
      </Container>
    </footer>
  );
}

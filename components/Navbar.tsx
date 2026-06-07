"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(navLinks[i].label);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navbarStyle: React.CSSProperties = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
    transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
    background: scrolled ? "rgba(15,23,42,0.75)" : "transparent",
    backdropFilter: scrolled ? "blur(16px)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
    boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.25)" : "none",
  };

  const innerStyle: React.CSSProperties = {
    maxWidth: 1280, margin: "0 auto", padding: "0 2rem",
    height: 72, display: "flex", alignItems: "center", justifyContent: "space-between",
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={navbarStyle}
      >
        <div style={innerStyle}>
          {/* Logo */}
          <a href="#home" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <span className="gradient-text" style={{ fontSize: "1.2rem", fontWeight: 900, letterSpacing: "-0.02em" }}>
              Deepak R
            </span>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#38BDF8", display: "inline-block" }} />
          </a>

          {/* Desktop nav */}
          <ul style={{ display: "flex", alignItems: "center", gap: 4, listStyle: "none", margin: 0, padding: 0 }} className="desktop-nav">
            {navLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  id={`nav-${link.label.toLowerCase()}`}
                  onClick={() => { setActive(link.label); setMenuOpen(false); }}
                  style={{
                    position: "relative", display: "block", padding: "7px 14px",
                    fontSize: "0.875rem", fontWeight: 500, borderRadius: 8, textDecoration: "none",
                    color: active === link.label ? "#38BDF8" : "#94A3B8",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => { if (active !== link.label) (e.currentTarget as HTMLAnchorElement).style.color = "#F8FAFC"; }}
                  onMouseLeave={e => { if (active !== link.label) (e.currentTarget as HTMLAnchorElement).style.color = "#94A3B8"; }}
                >
                  {link.label}
                  {active === link.label && (
                    <motion.span
                      layoutId="nav-indicator"
                      style={{ position: "absolute", inset: 0, borderRadius: 8, background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.2)" }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Resume button */}
          <a href="/Portfolio.pdf" download id="nav-resume-btn"
            className="btn-primary desktop-nav"
            style={{ padding: "9px 22px", fontSize: "0.85rem" }}>
            Resume
          </a>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle" className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8", padding: 8, borderRadius: 8, display: "none" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }} transition={{ type: "tween", duration: 0.28 }}
            style={{ position: "fixed", inset: 0, zIndex: 40 }}
            className="mobile-menu-overlay"
          >
            <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }} onClick={() => setMenuOpen(false)} />
            <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 280,
              background: "#0F172A", borderLeft: "1px solid rgba(255,255,255,0.08)",
              display: "flex", flexDirection: "column", paddingTop: 96, padding: "96px 2rem 2rem" }}>
              {navLinks.map((link, i) => (
                <motion.a key={link.label} href={link.href}
                  onClick={() => { setActive(link.label); setMenuOpen(false); }}
                  initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.045 }}
                  style={{ display: "block", padding: "14px 0", fontSize: "1.05rem", fontWeight: 600,
                    borderBottom: "1px solid rgba(255,255,255,0.05)", textDecoration: "none",
                    color: active === link.label ? "#38BDF8" : "#94A3B8", transition: "color 0.2s" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a href="/Portfolio.pdf" download className="btn-primary"
                style={{ marginTop: "1.5rem", justifyContent: "center" }}
                onClick={() => setMenuOpen(false)}>
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        .mobile-menu-overlay { display: none !important; }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .mobile-menu-overlay { display: block !important; }
        }
      `}</style>
    </>
  );
}

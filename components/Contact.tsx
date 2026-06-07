"use client";

import { Container } from "@/components/Container";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Mail, CheckCircle, AlertCircle } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const socials = [
  { id: "contact-email", icon: Mail, label: "Email", href: "mailto:deepakramaswamy13@gmail.com", color: "#38BDF8" },
  { id: "contact-linkedin", icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/deepak-ramaswamy-6131ba322/", color: "#0A66C2" },
  { id: "contact-github", icon: FaGithub, label: "GitHub", href: "https://github.com/deepakramaswamy2006", color: "#FFFFFF" },
  { id: "contact-leetcode", icon: SiLeetcode, label: "LeetCode", href: "https://leetcode.com/u/deepakramaswamy/", color: "#FFA116" },
];

type FormState = "idle" | "loading" | "success" | "error";

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "12px 16px", borderRadius: 12,
  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
  color: "#F8FAFC", fontSize: "0.875rem", outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: "0.7rem", fontWeight: 700,
  textTransform: "uppercase", letterSpacing: "0.15em", color: "#94A3B8", marginBottom: 8,
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<FormState>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise(r => setTimeout(r, 1200));
    if (form.name && form.email && form.message) {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } else setStatus("error");
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section">
      <div style={{ position: "absolute", bottom: -80, left: "50%", transform: "translateX(-50%)", width: 600, height: 300, borderRadius: "50%", background: "rgba(56,189,248,0.04)", filter: "blur(60px)", pointerEvents: "none" }} />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="section-header"
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact <span className="gradient-text">Me</span></h2>
          <p style={{ color: "#64748B", fontSize: "0.95rem", marginTop: "0.75rem", maxWidth: 440, margin: "0.75rem auto 0" }}>
            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem", maxWidth: 900, margin: "0 auto" }} className="contact-grid">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div>
                <label htmlFor="contact-name" style={labelStyle}>Name</label>
                <input id="contact-name" name="name" type="text" required value={form.name}
                  onChange={handleChange} placeholder="Your name"
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = "#38BDF8"; e.target.style.boxShadow = "0 0 0 3px rgba(56,189,248,0.15)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                />
              </div>
              <div>
                <label htmlFor="contact-email-field" style={labelStyle}>Email</label>
                <input id="contact-email-field" name="email" type="email" required value={form.email}
                  onChange={handleChange} placeholder="your@email.com"
                  style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = "#38BDF8"; e.target.style.boxShadow = "0 0 0 3px rgba(56,189,248,0.15)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                />
              </div>
              <div>
                <label htmlFor="contact-message" style={labelStyle}>Message</label>
                <textarea id="contact-message" name="message" required rows={5} value={form.message}
                  onChange={handleChange} placeholder="Tell me about your project or just say hi…"
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={e => { e.target.style.borderColor = "#38BDF8"; e.target.style.boxShadow = "0 0 0 3px rgba(56,189,248,0.15)"; }}
                  onBlur={e => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                />
              </div>

              {status === "success" && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "#34D399",
                    background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: 12, padding: "10px 14px" }}>
                  <CheckCircle size={15} />Message sent! I&apos;ll get back to you soon.
                </motion.div>
              )}
              {status === "error" && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "#F87171",
                    background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: 12, padding: "10px 14px" }}>
                  <AlertCircle size={15} />Something went wrong. Please try again.
                </motion.div>
              )}

              <motion.button id="contact-submit" type="submit" disabled={status === "loading"}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                className="btn-primary" style={{ justifyContent: "center" }}>
                {status === "loading"
                  ? <><span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />Sending…</>
                  : <><Send size={15} />Send Message</>
                }
              </motion.button>
            </form>
          </motion.div>

          {/* Social + availability */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div className="glass" style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#F8FAFC", margin: 0 }}>Connect with me</h3>
              <p style={{ fontSize: "0.85rem", color: "#64748B", margin: 0, lineHeight: 1.6 }}>
                Feel free to reach out through any of these platforms.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {socials.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.a key={s.id} id={s.id} href={s.href}
                      target={s.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                      whileHover={{ x: 5 }}
                      style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "12px 14px",
                        borderRadius: 12, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                        textDecoration: "none", transition: "all 0.2s", cursor: "pointer" }}
                      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)"; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.03)"; }}
                    >
                      <div style={{ width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                        background: `${s.color}12`, border: `1px solid ${s.color}25`, flexShrink: 0 }}>
                        <Icon size={17} style={{ color: s.color }} />
                      </div>
                      <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "#94A3B8" }}>{s.label}</span>
                      <span style={{ marginLeft: "auto", color: "#475569", fontSize: "0.75rem" }}>↗</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="glass" style={{ padding: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34D399", flexShrink: 0, animation: "pulse 1.5s ease-in-out infinite" }} />
                <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "#F8FAFC" }}>Available for opportunities</span>
              </div>
              <p style={{ fontSize: "0.78rem", color: "#64748B", margin: 0, lineHeight: 1.6 }}>
                Open to internships, collaborations, and full-time roles in AI/ML and full-stack development.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .contact-grid { grid-template-columns: 1fr !important; }
        @media (min-width: 768px) { .contact-grid { grid-template-columns: 3fr 2fr !important; } }
      `}</style>
    </section>
  );
}

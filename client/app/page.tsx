"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { useResumeStore } from "@/store/resumeStore";
import UploadZone from "@/components/UploadZone";
import AnalysisPanel from "@/components/AnalysisPanel";
import MatchPanel from "@/components/MatchPanel";
import SuggestionsPanel from "@/components/SuggestionsPanel";
import { ArrowRight, Zap, Target, Sparkles, BarChart3, FileText, CheckCircle } from "lucide-react";

const features = [
  { icon: BarChart3, title: "ATS Score", desc: "Instant compatibility score against 1,000+ ATS systems" },
  { icon: Target, title: "Job Matching", desc: "Semantic analysis matching your skills to job descriptions" },
  { icon: Sparkles, title: "AI Rewrites", desc: "GPT-powered bullet point improvements with real impact" },
  { icon: Zap, title: "Skill Gaps", desc: "Personalized learning paths for missing skills" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const pageVariants: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
};

function LandingPage() {
  const { setActiveTab, parsedResume } = useResumeStore();

  return (
    <div style={{ position: "relative" }}>
      {/* Hero gradient */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "70vh",
        background: "radial-gradient(ellipse 80% 60% at 50% -5%, rgba(99,102,241,0.15), transparent)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        {/* Hero */}
        <motion.section variants={containerVariants} initial="hidden" animate="visible" style={{ paddingTop: "80px", textAlign: "center" }}>
          <motion.div variants={itemVariants} style={{ display: "inline-flex", marginBottom: "24px" }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "6px 16px", borderRadius: "999px",
              background: "rgba(99, 102, 241, 0.12)", border: "1px solid rgba(99, 102, 241, 0.25)",
              color: "var(--accent)", fontSize: "13px", fontWeight: 500,
            }}>
              <Sparkles size={14} />AI-Powered Resume Intelligence
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} style={{
            fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.05,
            letterSpacing: "-0.03em", color: "var(--text-primary)", marginBottom: "24px",
          }}>
            Your resume,{" "}
            <span style={{ background: "var(--accent-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              optimized
            </span>
            <br />by intelligence.
          </motion.h1>

          <motion.p variants={itemVariants} style={{
            fontSize: "18px", color: "var(--text-secondary)", maxWidth: "560px",
            margin: "0 auto 40px", lineHeight: 1.7,
          }}>
            Upload your resume and get an instant ATS score, keyword analysis,
            job match percentage, and AI-powered rewrites — in seconds.
          </motion.p>

          <motion.div variants={itemVariants} style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginBottom: "56px" }}>
            {parsedResume && (
              <motion.button onClick={() => setActiveTab("analysis")} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                View Analysis <ArrowRight size={16} />
              </motion.button>
            )}
            <motion.button
              onClick={() => document.getElementById("upload-zone")?.scrollIntoView({ behavior: "smooth" })}
              className={parsedResume ? "btn-secondary" : "btn-primary"}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <FileText size={16} />{parsedResume ? "Upload New Resume" : "Get Started Free"}
            </motion.button>
          </motion.div>

          <motion.div variants={itemVariants} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", flexWrap: "wrap", marginBottom: "80px" }}>
            {["No account needed", "PDF parsing in 2s", "Free & private"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle size={14} color="var(--success)" />
                <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.section>

        {/* Upload Zone */}
        <motion.section id="upload-zone" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} style={{ marginBottom: "100px" }}>
          <div style={{ maxWidth: "700px", margin: "0 auto" }}>
            <UploadZone />
          </div>
        </motion.section>

        {/* Feature Grid */}
        <motion.section variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} style={{ paddingBottom: "100px" }}>
          <motion.h2 variants={itemVariants} style={{ textAlign: "center", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px" }}>
            Everything your resume needs
          </motion.h2>
          <motion.p variants={itemVariants} style={{ textAlign: "center", color: "var(--text-secondary)", fontSize: "15px", marginBottom: "48px" }}>
            Four AI-powered tools, one seamless workflow
          </motion.p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            {features.map((feat, i) => (
              <motion.div key={feat.title} variants={itemVariants} whileHover={{ y: -4, boxShadow: "var(--shadow-accent)" }} className="glass" style={{ padding: "28px 24px" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "12px",
                  background: `rgba(${i % 2 === 0 ? "99,102,241" : "168,85,247"}, 0.15)`,
                  border: `1px solid rgba(${i % 2 === 0 ? "99,102,241" : "168,85,247"}, 0.25)`,
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px",
                }}>
                  <feat.icon size={22} color={i % 2 === 0 ? "var(--accent)" : "var(--accent-2)"} />
                </div>
                <h3 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "17px", color: "var(--text-primary)", marginBottom: "8px" }}>{feat.title}</h3>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.6 }}>{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default function AppPage() {
  const { activeTab } = useResumeStore();

  return (
    <AnimatePresence mode="wait">
      {activeTab === "upload" && (
        <motion.div key="upload" {...pageVariants}>
          <LandingPage />
        </motion.div>
      )}
      {activeTab === "analysis" && (
        <motion.div key="analysis" {...pageVariants}>
          <AnalysisPanel />
        </motion.div>
      )}
      {activeTab === "match" && (
        <motion.div key="match" {...pageVariants}>
          <MatchPanel />
        </motion.div>
      )}
      {activeTab === "suggestions" && (
        <motion.div key="suggestions" {...pageVariants}>
          <SuggestionsPanel />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

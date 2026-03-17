"use client";

import { motion } from "framer-motion";
import { useResumeStore } from "@/store/resumeStore";
import ScoreRing from "@/components/ScoreRing";
import { AlertTriangle, CheckCircle, TrendingUp, BookOpen, FileText } from "lucide-react";

export default function AnalysisPage() {
  const { atsResult, isAnalyzing, parsedResume } = useResumeStore();

  if (isAnalyzing) {
    return <AnalyzingState />;
  }

  if (!atsResult) {
    return <EmptyState />;
  }

  const { ats_score, breakdown, missing_sections, missing_keywords, present_keywords, action_verbs_found, suggestions } = atsResult;

  const breakdownItems = [
    { key: "sections", label: "Sections" },
    { key: "skills", label: "Skills" },
    { key: "action_verbs", label: "Action Verbs" },
    { key: "contact", label: "Contact Info" },
    { key: "word_count", label: "Length" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}
    >
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: "32px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px" }}>
          Resume Analysis
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "36px" }}>
          {parsedResume?.word_count} words detected · {parsedResume?.skills.length} skills found · {parsedResume?.action_verbs.length} action verbs
        </p>
      </motion.div>

      {/* Top Row: Score + Breakdown */}
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "24px", marginBottom: "24px", flexWrap: "wrap" }}>
        {/* Score Ring Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass"
          style={{ padding: "40px 48px", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <ScoreRing score={ats_score} size={200} />
        </motion.div>

        {/* Score Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="glass"
          style={{ padding: "28px" }}
        >
          <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "18px", marginBottom: "20px", color: "var(--text-primary)" }}>
            Score Breakdown
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {breakdownItems.map(({ key, label }) => {
              const val = breakdown[key] ?? 0;
              const color = val >= 75 ? "#22d3a5" : val >= 50 ? "#f59e0b" : "#f43f5e";
              return (
                <div key={key}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{label}</span>
                    <span style={{ fontSize: "13px", fontWeight: 600, color }}>{val}%</span>
                  </div>
                  <div style={{ height: "6px", borderRadius: "6px", background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${val}%` }}
                      transition={{ delay: 0.3, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                      style={{ height: "100%", borderRadius: "6px", background: color, boxShadow: `0 0 8px ${color}66` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Keywords + Suggestions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
        {/* Present Keywords */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass"
          style={{ padding: "24px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <CheckCircle size={18} color="var(--success)" />
            <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
              Detected Keywords ({present_keywords.length})
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {present_keywords.map((kw) => (
              <motion.span key={kw} whileHover={{ scale: 1.05 }} className="chip chip-success">{kw}</motion.span>
            ))}
            {present_keywords.length === 0 && (
              <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>No recognized keywords detected.</p>
            )}
          </div>
        </motion.div>

        {/* Missing Keywords */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass"
          style={{ padding: "24px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <AlertTriangle size={18} color="var(--warning)" />
            <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
              Missing Keywords ({missing_keywords.length})
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {missing_keywords.slice(0, 15).map((kw) => (
              <motion.span key={kw} whileHover={{ scale: 1.05 }} className="chip chip-warning">{kw}</motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Action Verbs + Suggestions Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* Action Verbs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass"
          style={{ padding: "24px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <TrendingUp size={18} color="var(--accent)" />
            <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
              Action Verbs Found
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {action_verbs_found.map((v) => (
              <span key={v} className="chip chip-neutral" style={{ textTransform: "capitalize" }}>{v}</span>
            ))}
            {action_verbs_found.length === 0 && (
              <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>No strong action verbs detected.</p>
            )}
          </div>
        </motion.div>

        {/* Improvement Suggestions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass"
          style={{ padding: "24px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <BookOpen size={18} color="var(--accent-2)" />
            <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "16px", color: "var(--text-primary)" }}>
              Improvement Tips
            </h2>
          </div>
          {suggestions.length === 0 ? (
            <p style={{ fontSize: "13px", color: "var(--success)" }}>✓ Your resume looks great!</p>
          ) : (
            <ul style={{ display: "flex", flexDirection: "column", gap: "10px", listStyle: "none" }}>
              {suggestions.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    background: "rgba(245, 158, 11, 0.06)",
                    border: "1px solid rgba(245, 158, 11, 0.15)",
                    alignItems: "flex-start",
                    lineHeight: 1.5,
                  }}
                >
                  <span style={{ color: "var(--warning)", flexShrink: 0, marginTop: "1px" }}>→</span>
                  {s}
                </motion.li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

function AnalyzingState() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "20px" }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        style={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          border: "3px solid rgba(99,102,241,0.2)",
          borderTopColor: "var(--accent)",
        }}
      />
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "20px", color: "var(--text-primary)" }}>
          Analyzing your resume...
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginTop: "4px" }}>
          Computing ATS score and keyword density
        </p>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" }}>
      <div style={{
        width: 64,
        height: 64,
        borderRadius: "18px",
        background: "rgba(99,102,241,0.1)",
        border: "1px solid var(--border-accent)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <FileText size={28} color="var(--accent)" />
      </div>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "18px", color: "var(--text-primary)" }}>
          No resume uploaded yet
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginTop: "4px" }}>
          Go to the Upload tab to get started
        </p>
      </div>
    </div>
  );
}

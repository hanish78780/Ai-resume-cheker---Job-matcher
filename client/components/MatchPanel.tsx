"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useResumeStore } from "@/store/resumeStore";
import { matchJob } from "@/services/api";
import { Target, Loader2, FileText, ChevronRight } from "lucide-react";
import ScoreRing from "@/components/ScoreRing";

export default function MatchPanel() {
  const {
    parsedResume,
    jobDescription,
    setJobDescription,
    matchResult,
    setMatchResult,
    isMatching,
    setIsMatching,
    setActiveTab,
    setSuggestions,
    setIsGeneratingSuggestions,
  } = useResumeStore();

  const [error, setError] = useState<string | null>(null);

  const handleMatch = async () => {
    if (!parsedResume?.raw_text || !jobDescription.trim()) return;
    setIsMatching(true);
    setError(null);
    try {
      const result = await matchJob(parsedResume.raw_text, jobDescription);
      setMatchResult(result);
    } catch {
      setError("Failed to match. Please check the server is running.");
    } finally {
      setIsMatching(false);
    }
  };

  const handleGetSuggestions = async () => {
    if (!parsedResume?.raw_text || !matchResult) return;
    setIsGeneratingSuggestions(true);
    setActiveTab("suggestions");
    try {
      const { getSuggestions } = await import("@/services/api");
      const result = await getSuggestions(parsedResume.raw_text, matchResult.missing_skills);
      setSuggestions(result);
    } catch {
      // Handled in suggestions panel
    } finally {
      setIsGeneratingSuggestions(false);
    }
  };

  if (!parsedResume) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" }}>
        <FileText size={48} color="var(--accent)" style={{ opacity: 0.5 }} />
        <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "18px", color: "var(--text-primary)" }}>Upload a resume first</p>
        <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Head to the Upload tab to get started</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ maxWidth: "1100px", margin: "0 auto", padding: "40px 24px" }}
    >
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: "32px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "4px" }}>
          Job Match
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "36px" }}>
          Paste a job description to see how well your resume matches
        </p>
      </motion.div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass"
        style={{ padding: "28px", marginBottom: "24px" }}
      >
        <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "var(--text-secondary)", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the full job description here — the more detail, the better the match analysis..."
          rows={10}
          style={{
            width: "100%",
            background: "rgba(255,255,255,0.03)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            padding: "16px",
            color: "var(--text-primary)",
            fontSize: "14px",
            fontFamily: "Inter, sans-serif",
            lineHeight: 1.7,
            resize: "vertical",
            outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
        {error && (
          <p style={{ color: "var(--danger)", fontSize: "13px", marginTop: "8px" }}>{error}</p>
        )}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "16px" }}>
          <motion.button
            onClick={handleMatch}
            disabled={!jobDescription.trim() || isMatching}
            whileHover={!isMatching && jobDescription.trim() ? { scale: 1.03 } : {}}
            whileTap={!isMatching && jobDescription.trim() ? { scale: 0.97 } : {}}
            className="btn-primary"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              opacity: !jobDescription.trim() || isMatching ? 0.5 : 1,
              cursor: !jobDescription.trim() || isMatching ? "not-allowed" : "pointer",
            }}
          >
            {isMatching ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                  <Loader2 size={16} />
                </motion.div>
                Matching...
              </>
            ) : (
              <>
                <Target size={16} />
                Analyze Match
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {matchResult && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
          >
            {/* Match Score + Recommendation */}
            <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "24px", marginBottom: "24px" }}>
              <motion.div
                className="glass"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{ padding: "40px 48px", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <ScoreRing score={matchResult.match_percentage} size={180} label="Match Score" />
              </motion.div>

              <motion.div
                className="glass"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "16px" }}
              >
                <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "18px", color: "var(--text-primary)" }}>
                  Match Insights
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {[
                    { label: "Skill Overlap", val: matchResult.skill_overlap_percentage },
                    { label: "Semantic Similarity", val: matchResult.tfidf_similarity },
                  ].map(({ label, val }) => {
                    const color = val >= 60 ? "#22d3a5" : val >= 40 ? "#f59e0b" : "#f43f5e";
                    return (
                      <div key={label}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                          <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{label}</span>
                          <span style={{ fontSize: "13px", fontWeight: 600, color }}>{val}%</span>
                        </div>
                        <div style={{ height: "6px", borderRadius: "6px", background: "rgba(255,255,255,0.06)" }}>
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

                {/* Recommendation */}
                <div style={{
                  padding: "14px 16px",
                  borderRadius: "12px",
                  background: "rgba(99, 102, 241, 0.08)",
                  border: "1px solid var(--border-accent)",
                  fontSize: "14px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  marginTop: "4px",
                }}>
                  💡 {matchResult.recommendation}
                </div>

                <motion.button
                  onClick={handleGetSuggestions}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary"
                  style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "auto", width: "fit-content" }}
                >
                  Get AI Suggestions <ChevronRight size={16} />
                </motion.button>
              </motion.div>
            </div>

            {/* Matched vs Missing Skills */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass"
                style={{ padding: "24px" }}
              >
                <h3 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "16px", color: "var(--success)", marginBottom: "14px" }}>
                  ✓ Matched Skills ({matchResult.matched_skills.length})
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {matchResult.matched_skills.map((s) => (
                    <motion.span key={s} whileHover={{ scale: 1.05 }} className="chip chip-success">{s}</motion.span>
                  ))}
                  {matchResult.matched_skills.length === 0 && (
                    <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>No skills matched.</p>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass"
                style={{ padding: "24px" }}
              >
                <h3 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "16px", color: "var(--danger)", marginBottom: "14px" }}>
                  ✗ Missing Skills ({matchResult.missing_skills.length})
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {matchResult.missing_skills.map((s) => (
                    <motion.span key={s} whileHover={{ scale: 1.05 }} className="chip chip-danger">{s}</motion.span>
                  ))}
                  {matchResult.missing_skills.length === 0 && (
                    <p style={{ fontSize: "13px", color: "var(--success)" }}>Perfect skill match!</p>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

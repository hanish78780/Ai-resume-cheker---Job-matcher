"use client";

import { motion } from "framer-motion";
import { useResumeStore } from "@/store/resumeStore";
import RewriteCard from "@/components/RewriteCard";
import { Sparkles, BookOpen, Loader2, ExternalLink, FileText } from "lucide-react";

export default function SuggestionsPanel() {
  const { suggestions, isGeneratingSuggestions, parsedResume } = useResumeStore();

  if (!parsedResume) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" }}>
        <FileText size={48} color="var(--accent)" style={{ opacity: 0.5 }} />
        <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "18px", color: "var(--text-primary)" }}>Upload a resume first</p>
        <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Run a Job Match to get personalized suggestions</p>
      </div>
    );
  }

  if (isGeneratingSuggestions) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "20px" }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            border: "3px solid rgba(168,85,247,0.2)",
            borderTopColor: "var(--accent-2)",
          }}
        />
        <div style={{ textAlign: "center" }}>
          <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "20px", color: "var(--text-primary)" }}>
            Generating AI suggestions...
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", marginTop: "4px" }}>
            Our AI is rewriting your bullet points
          </p>
        </div>
      </div>
    );
  }

  if (!suggestions) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", gap: "16px" }}>
        <div style={{
          width: 64,
          height: 64,
          borderRadius: "18px",
          background: "rgba(168,85,247,0.1)",
          border: "1px solid rgba(168,85,247,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <Sparkles size={28} color="var(--accent-2)" />
        </div>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "18px", color: "var(--text-primary)" }}>
            No suggestions yet
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: "14px", marginTop: "4px" }}>
            Run a Job Match and click "Get AI Suggestions"
          </p>
        </div>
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
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
          <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: "32px", fontWeight: 800, color: "var(--text-primary)" }}>
            AI Suggestions
          </h1>
          {!suggestions.used_ai && (
            <span style={{
              padding: "4px 12px",
              borderRadius: "999px",
              background: "rgba(245, 158, 11, 0.12)",
              border: "1px solid rgba(245, 158, 11, 0.25)",
              color: "var(--warning)",
              fontSize: "11px",
              fontWeight: 600,
            }}>
              Demo Mode
            </span>
          )}
        </div>
        <p style={{ color: "var(--text-secondary)", fontSize: "15px", marginBottom: "36px" }}>
          {suggestions.used_ai
            ? "GPT-powered rewrites tailored to your resume"
            : "Sample rewrites shown — add an OpenAI API key for personalized AI rewrites"}
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", alignItems: "start" }}>
        {/* Rewrite Cards Column */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <Sparkles size={18} color="var(--accent-2)" />
            <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "18px", color: "var(--text-primary)" }}>
              Bullet Rewrites ({suggestions.rewrites.length})
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {suggestions.rewrites.map((item, i) => (
              <RewriteCard
                key={i}
                index={i}
                original={item.original}
                rewrite={item.rewrite}
                improvement={item.improvement}
              />
            ))}
          </div>
        </div>

        {/* Skill Gap Column */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
            <BookOpen size={18} color="var(--accent)" />
            <h2 style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700, fontSize: "18px", color: "var(--text-primary)" }}>
              Skill Gap Roadmap
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {suggestions.skill_gaps.length === 0 ? (
              <div className="glass" style={{ padding: "24px", textAlign: "center" }}>
                <p style={{ color: "var(--success)", fontWeight: 600 }}>🎉 Great skill match! No major gaps detected.</p>
              </div>
            ) : (
              suggestions.skill_gaps.map((gap, i) => (
                <motion.div
                  key={gap.skill}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass"
                  style={{ padding: "18px 20px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{
                      fontFamily: "Outfit, sans-serif",
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "var(--text-primary)",
                      textTransform: "capitalize",
                    }}>
                      {gap.skill}
                    </span>
                    <span className="chip chip-neutral" style={{ fontSize: "11px" }}>{gap.level}</span>
                  </div>
                  <p style={{ fontSize: "12px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    📚 {gap.resource}
                  </p>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

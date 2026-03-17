"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, CheckCheck, Sparkles, ArrowRight } from "lucide-react";

interface RewriteCardProps {
  original: string;
  rewrite: string;
  improvement: string;
  index: number;
}

export default function RewriteCard({ original, rewrite, improvement, index }: RewriteCardProps) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(rewrite);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={() => setExpanded(!expanded)}
      className="glass"
      style={{
        padding: "20px",
        cursor: "pointer",
        border: "1px solid var(--border)",
        transition: "border-color 0.2s, box-shadow 0.2s",
      }}
      whileHover={{ borderColor: "var(--border-accent)", boxShadow: "var(--shadow-accent)" }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{
            width: 28,
            height: 28,
            borderRadius: "8px",
            background: "var(--accent-gradient)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <Sparkles size={14} color="white" />
          </div>
          <span style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            color: "var(--text-primary)",
          }}>
            Bullet {index + 1}
          </span>
        </div>
        <motion.button
          onClick={handleCopy}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 12px",
            borderRadius: "8px",
            border: "1px solid var(--border-accent)",
            background: "transparent",
            color: copied ? "var(--success)" : "var(--accent)",
            fontSize: "12px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </motion.button>
      </div>

      {/* Original */}
      <div style={{
        padding: "12px 14px",
        borderRadius: "10px",
        background: "rgba(244, 63, 94, 0.06)",
        border: "1px solid rgba(244, 63, 94, 0.15)",
        marginBottom: "10px",
      }}>
        <p style={{ fontSize: "11px", color: "var(--danger)", fontWeight: 600, marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Original
        </p>
        <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
          {original}
        </p>
      </div>

      {/* Arrow */}
      <div style={{ display: "flex", justifyContent: "center", margin: "6px 0" }}>
        <ArrowRight size={16} color="var(--text-muted)" />
      </div>

      {/* Rewrite */}
      <div style={{
        padding: "12px 14px",
        borderRadius: "10px",
        background: "rgba(34, 211, 165, 0.06)",
        border: "1px solid rgba(34, 211, 165, 0.2)",
      }}>
        <p style={{ fontSize: "11px", color: "var(--success)", fontWeight: 600, marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          AI Rewrite
        </p>
        <p style={{ fontSize: "13px", color: "var(--text-primary)", lineHeight: 1.6 }}>
          {rewrite}
        </p>
      </div>

      {/* Why it's better */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: "hidden" }}
          >
            <div style={{
              marginTop: "12px",
              padding: "10px 14px",
              borderRadius: "8px",
              background: "rgba(99, 102, 241, 0.08)",
              border: "1px solid rgba(99, 102, 241, 0.15)",
            }}>
              <p style={{ fontSize: "12px", color: "var(--accent)", fontWeight: 500 }}>
                💡 {improvement}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expand hint */}
      <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", marginTop: "10px" }}>
        {expanded ? "Click to collapse" : "Click to see why this is better"}
      </p>
    </motion.div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useResumeStore } from "@/store/resumeStore";
import Link from "next/link";

const tabs = [
  { id: "upload", label: "Upload" },
  { id: "analysis", label: "Analysis" },
  { id: "match", label: "Job Match" },
  { id: "suggestions", label: "Suggestions" },
] as const;

export default function NavBar() {
  const { theme, toggleTheme } = useTheme();
  const { activeTab, setActiveTab, parsedResume } = useResumeStore();

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        padding: "12px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "var(--surface)",
        backdropFilter: "blur(24px)",
        borderBottom: "1px solid var(--border)",
        gap: "16px",
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <motion.div
          style={{ display: "flex", alignItems: "center", gap: "8px" }}
          whileHover={{ scale: 1.03 }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{
              width: 32,
              height: 32,
              borderRadius: "8px",
              background: "var(--accent-gradient)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Sparkles size={16} color="white" />
          </motion.div>
          <span
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 700,
              fontSize: "18px",
              background: "var(--accent-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ResumeAI
          </span>
        </motion.div>
      </Link>

      {/* Tab Navigation */}
      <div
        style={{
          display: "flex",
          gap: "4px",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "4px",
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const isDisabled = tab.id !== "upload" && !parsedResume;
          return (
            <motion.button
              key={tab.id}
              onClick={() => !isDisabled && setActiveTab(tab.id)}
              disabled={isDisabled}
              whileHover={!isDisabled ? { scale: 1.02 } : {}}
              whileTap={!isDisabled ? { scale: 0.98 } : {}}
              style={{
                position: "relative",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                cursor: isDisabled ? "not-allowed" : "pointer",
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: isActive ? 600 : 400,
                color: isDisabled
                  ? "var(--text-muted)"
                  : isActive
                  ? "white"
                  : "var(--text-secondary)",
                background: "transparent",
                transition: "all 0.2s ease",
                opacity: isDisabled ? 0.4 : 1,
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-tab"
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "8px",
                    background: "var(--accent-gradient)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span style={{ position: "relative", zIndex: 1 }}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Theme Toggle */}
      <motion.button
        onClick={toggleTheme}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        style={{
          width: 40,
          height: 40,
          borderRadius: "10px",
          border: "1px solid var(--border)",
          background: "var(--surface)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-secondary)",
          flexShrink: 0,
        }}
        aria-label="Toggle theme"
      >
        <AnimatePresence mode="wait">
          {theme === "dark" ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sun size={18} />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Moon size={18} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </nav>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface ScoreRingProps {
  score: number;        // 0 - 100
  size?: number;
  strokeWidth?: number;
  label?: string;
}

function getColor(score: number): string {
  if (score >= 75) return "#22d3a5"; // green
  if (score >= 50) return "#f59e0b"; // amber
  return "#f43f5e"; // red
}

export default function ScoreRing({
  score,
  size = 180,
  strokeWidth = 12,
  label = "ATS Score",
}: ScoreRingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayed, setDisplayed] = useState(0);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const color = getColor(score);

  // Count-up animation
  useEffect(() => {
    if (!isInView) return;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      setDisplayed(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isInView, score]);

  const strokeDashoffset = circumference - (displayed / 100) * circumference;

  return (
    <div ref={ref} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Progress */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isInView ? strokeDashoffset : circumference}
            style={{
              filter: `drop-shadow(0 0 12px ${color}88)`,
              transition: "stroke-dashoffset 0.05s linear, stroke 0.4s ease",
            }}
          />
        </svg>

        {/* Center value */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2px",
          }}
        >
          <span
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: size * 0.22,
              fontWeight: 800,
              color,
              lineHeight: 1,
              filter: `drop-shadow(0 0 8px ${color}66)`,
            }}
          >
            {displayed}
          </span>
          <span
            style={{
              fontSize: "11px",
              color: "var(--text-muted)",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            / 100
          </span>
        </div>
      </div>

      {/* Label */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            color: "var(--text-primary)",
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: "12px",
            color,
            fontWeight: 500,
            marginTop: "2px",
          }}
        >
          {score >= 75 ? "Excellent" : score >= 50 ? "Needs Work" : "Poor"}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { uploadAndParse, analyzeResume } from "@/services/api";

export default function UploadZone() {
  const {
    setFileName,
    setIsUploading,
    isUploading,
    uploadError,
    setUploadError,
    setParsedResume,
    setATSResult,
    setIsAnalyzing,
    setActiveTab,
    fileName,
  } = useResumeStore();

  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setFileName(file.name);
      setUploadError(null);
      setIsUploading(true);

      try {
        const parsed = await uploadAndParse(file);
        setParsedResume(parsed);
        setIsUploading(false);

        // Immediately analyze after parsing
        setIsAnalyzing(true);
        const atsResult = await analyzeResume(parsed);
        setATSResult(atsResult);
        setIsAnalyzing(false);
        setActiveTab("analysis");
      } catch (err: unknown) {
        setIsUploading(false);
        setIsAnalyzing(false);
        const message = err instanceof Error ? err.message : "Upload failed. Please try again.";
        setUploadError(message);
      }
    },
    [setFileName, setUploadError, setIsUploading, setParsedResume, setATSResult, setIsAnalyzing, setActiveTab]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => {
      setIsDragActive(false);
      setUploadError("Only PDF files are accepted.");
    },
    disabled: isUploading,
  });

  return (
    <motion.div
      {...(getRootProps() as object)}
      className={`upload-zone ${isDragActive ? "drag-active" : ""}`}
      animate={isDragActive ? { scale: 1.02 } : { scale: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      style={{
        padding: "64px 40px",
        textAlign: "center",
        cursor: isUploading ? "not-allowed" : "pointer",
        position: "relative",
      }}
    >
      <input {...getInputProps()} />

      <AnimatePresence mode="wait">
        {isUploading ? (
          <motion.div
            key="uploading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Loader2 size={48} color="var(--accent)" />
            </motion.div>
            <div>
              <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "18px", color: "var(--text-primary)" }}>
                Parsing your resume...
              </p>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "4px" }}>
                {fileName}
              </p>
            </div>
          </motion.div>
        ) : fileName && !uploadError ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5 }}
            >
              <CheckCircle2 size={48} color="var(--success)" />
            </motion.div>
            <div>
              <p style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600, fontSize: "18px", color: "var(--success)" }}>
                Resume uploaded!
              </p>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "4px" }}>
                {fileName} · Drop a new PDF to replace
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" }}
          >
            {/* Upload icon with floating animation */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                width: 72,
                height: 72,
                borderRadius: "20px",
                background: "rgba(99, 102, 241, 0.1)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {isDragActive ? (
                <FileText size={32} color="var(--accent)" />
              ) : (
                <Upload size={32} color="var(--accent)" />
              )}
            </motion.div>

            <div>
              <p style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 700,
                fontSize: "20px",
                color: "var(--text-primary)",
              }}>
                {isDragActive ? "Release to upload" : "Drop your resume here"}
              </p>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "6px" }}>
                Drag & drop a PDF, or{" "}
                <span style={{ color: "var(--accent)", fontWeight: 500 }}>click to browse</span>
              </p>
              <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>
                PDF only · Max 10 MB · Text-based PDFs only
              </p>
            </div>

            {uploadError && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  background: "rgba(244, 63, 94, 0.12)",
                  border: "1px solid rgba(244, 63, 94, 0.25)",
                  color: "var(--danger)",
                  fontSize: "13px",
                }}
              >
                <AlertCircle size={16} />
                {uploadError}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

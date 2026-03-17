import { create } from "zustand";

export interface ParsedResume {
  raw_text: string;
  skills: string[];
  sections: Record<string, boolean>;
  action_verbs: string[];
  contact: { email: string | null; phone: string | null };
  word_count: number;
}

export interface ATSResult {
  ats_score: number;
  breakdown: Record<string, number>;
  missing_sections: string[];
  missing_keywords: string[];
  present_keywords: string[];
  action_verbs_found: string[];
  suggestions: string[];
}

export interface MatchResult {
  match_percentage: number;
  tfidf_similarity: number;
  skill_overlap_percentage: number;
  matched_skills: string[];
  missing_skills: string[];
  resume_skill_count: number;
  job_skill_count: number;
  recommendation: string;
}

export interface RewriteItem {
  original: string;
  rewrite: string;
  improvement: string;
}

export interface SkillGap {
  skill: string;
  level: string;
  resource: string;
}

export interface SuggestionsResult {
  rewrites: RewriteItem[];
  skill_gaps: SkillGap[];
  used_ai: boolean;
}

interface ResumeStore {
  // File state
  fileName: string | null;
  isUploading: boolean;
  uploadError: string | null;

  // Parsed resume
  parsedResume: ParsedResume | null;

  // Analysis results
  atsResult: ATSResult | null;
  isAnalyzing: boolean;

  // Job matching
  jobDescription: string;
  matchResult: MatchResult | null;
  isMatching: boolean;

  // Suggestions
  suggestions: SuggestionsResult | null;
  isGeneratingSuggestions: boolean;

  // Active tab for dashboard navigation
  activeTab: "upload" | "analysis" | "match" | "suggestions";

  // Actions
  setFileName: (name: string | null) => void;
  setIsUploading: (v: boolean) => void;
  setUploadError: (err: string | null) => void;
  setParsedResume: (r: ParsedResume) => void;
  setATSResult: (r: ATSResult) => void;
  setIsAnalyzing: (v: boolean) => void;
  setJobDescription: (jd: string) => void;
  setMatchResult: (r: MatchResult) => void;
  setIsMatching: (v: boolean) => void;
  setSuggestions: (s: SuggestionsResult) => void;
  setIsGeneratingSuggestions: (v: boolean) => void;
  setActiveTab: (tab: "upload" | "analysis" | "match" | "suggestions") => void;
  reset: () => void;
}

export const useResumeStore = create<ResumeStore>((set) => ({
  fileName: null,
  isUploading: false,
  uploadError: null,
  parsedResume: null,
  atsResult: null,
  isAnalyzing: false,
  jobDescription: "",
  matchResult: null,
  isMatching: false,
  suggestions: null,
  isGeneratingSuggestions: false,
  activeTab: "upload",

  setFileName: (name) => set({ fileName: name }),
  setIsUploading: (v) => set({ isUploading: v }),
  setUploadError: (err) => set({ uploadError: err }),
  setParsedResume: (r) => set({ parsedResume: r }),
  setATSResult: (r) => set({ atsResult: r }),
  setIsAnalyzing: (v) => set({ isAnalyzing: v }),
  setJobDescription: (jd) => set({ jobDescription: jd }),
  setMatchResult: (r) => set({ matchResult: r }),
  setIsMatching: (v) => set({ isMatching: v }),
  setSuggestions: (s) => set({ suggestions: s }),
  setIsGeneratingSuggestions: (v) => set({ isGeneratingSuggestions: v }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  reset: () =>
    set({
      fileName: null,
      parsedResume: null,
      atsResult: null,
      matchResult: null,
      suggestions: null,
      uploadError: null,
      activeTab: "upload",
    }),
}));

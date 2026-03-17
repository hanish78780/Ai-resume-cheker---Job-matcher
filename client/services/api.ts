import axios from "axios";
import {
  ParsedResume,
  ATSResult,
  MatchResult,
  SuggestionsResult,
} from "@/store/resumeStore";

const API_BASE = "/api";

/** Upload PDF and parse it into structured data */
export async function uploadAndParse(file: File): Promise<ParsedResume> {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await axios.post<ParsedResume>(`${API_BASE}/upload`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

/** Run ATS analysis on parsed resume */
export async function analyzeResume(parsed: ParsedResume): Promise<ATSResult> {
  const { data } = await axios.post<ATSResult>(`${API_BASE}/analyze`, parsed);
  return data;
}

/** Match resume against job description */
export async function matchJob(
  resumeText: string,
  jobDescription: string
): Promise<MatchResult> {
  const { data } = await axios.post<MatchResult>(`${API_BASE}/match`, {
    resume_text: resumeText,
    job_description: jobDescription,
  });
  return data;
}

/** Get AI suggestions and skill gap recommendations */
export async function getSuggestions(
  resumeText: string,
  missingSkills: string[]
): Promise<SuggestionsResult> {
  const { data } = await axios.post<SuggestionsResult>(`${API_BASE}/suggestions`, {
    resume_text: resumeText,
    missing_skills: missingSkills,
  });
  return data;
}

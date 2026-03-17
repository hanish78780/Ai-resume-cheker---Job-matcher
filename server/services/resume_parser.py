import io
import re
from typing import Optional
from pypdf import PdfReader
import nltk
from nltk.corpus import stopwords

# Download NLTK data on first run
try:
    nltk.data.find("corpora/stopwords")
except LookupError:
    nltk.download("stopwords", quiet=True)

SKILLS_KEYWORDS = [
    "python", "javascript", "typescript", "react", "node.js", "nodejs", "express",
    "fastapi", "django", "flask", "java", "c++", "c#", "go", "rust", "sql", "nosql",
    "mongodb", "postgresql", "mysql", "redis", "docker", "kubernetes", "aws", "azure",
    "gcp", "git", "linux", "machine learning", "deep learning", "tensorflow", "pytorch",
    "scikit-learn", "pandas", "numpy", "data analysis", "rest api", "graphql",
    "ci/cd", "agile", "scrum", "html", "css", "tailwind", "next.js", "vue",
    "angular", "flutter", "swift", "kotlin", "r", "tableau", "power bi", "excel",
]

SECTION_HEADERS = {
    "experience": ["experience", "work experience", "employment", "work history", "professional experience"],
    "education": ["education", "academic background", "qualifications", "academic qualifications"],
    "skills": ["skills", "technical skills", "core competencies", "competencies", "technologies"],
    "projects": ["projects", "personal projects", "key projects", "notable projects"],
    "certifications": ["certifications", "certificates", "licenses"],
    "summary": ["summary", "profile", "objective", "about me", "professional summary"],
}

ACTION_VERBS = [
    "achieved", "built", "created", "designed", "developed", "engineered", "established",
    "executed", "implemented", "improved", "increased", "launched", "led", "managed",
    "optimized", "reduced", "spearheaded", "streamlined", "transformed", "delivered",
    "collaborated", "coordinated", "mentored", "orchestrated", "drove", "accelerated",
]


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """Extract raw text from PDF bytes using pypdf."""
    text = ""
    reader = PdfReader(io.BytesIO(file_bytes))
    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"
    return text.strip()


def extract_skills(text: str) -> list[str]:
    """Find known skills mentioned in the resume text."""
    text_lower = text.lower()
    found = [skill for skill in SKILLS_KEYWORDS if skill in text_lower]
    return list(set(found))


def detect_sections(text: str) -> dict[str, bool]:
    """Detect which major resume sections are present."""
    text_lower = text.lower()
    detected = {}
    for section, headers in SECTION_HEADERS.items():
        detected[section] = any(h in text_lower for h in headers)
    return detected


def extract_action_verbs(text: str) -> list[str]:
    """Find action verbs used in the resume."""
    text_lower = text.lower()
    found = [v for v in ACTION_VERBS if re.search(rf"\b{v}\b", text_lower)]
    return found


def extract_contact_info(text: str) -> dict:
    """Extract email and phone number if found."""
    email_match = re.search(r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}", text)
    phone_match = re.search(r"(\+?\d[\d\s\-().]{7,}\d)", text)
    return {
        "email": email_match.group(0) if email_match else None,
        "phone": phone_match.group(0).strip() if phone_match else None,
    }


def parse_resume(file_bytes: bytes) -> dict:
    """Full resume parse: returns text, skills, sections, verbs, contact."""
    text = extract_text_from_pdf(file_bytes)
    return {
        "raw_text": text,
        "skills": extract_skills(text),
        "sections": detect_sections(text),
        "action_verbs": extract_action_verbs(text),
        "contact": extract_contact_info(text),
        "word_count": len(text.split()),
    }

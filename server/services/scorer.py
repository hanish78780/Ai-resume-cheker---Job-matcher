import re
import re
from services.resume_parser import SKILLS_KEYWORDS, ACTION_VERBS, SECTION_HEADERS

# Weights for ATS scoring components
WEIGHTS = {
    "sections": 0.30,      # Essential sections present
    "skills": 0.25,        # Skills density
    "action_verbs": 0.20,  # Strong action verbs
    "contact": 0.10,       # Contact info present
    "word_count": 0.15,    # Resume length appropriateness
}

ESSENTIAL_SECTIONS = ["experience", "education", "skills"]
OPTIMAL_WORD_COUNT = (300, 800)


def score_sections(sections: dict[str, bool]) -> tuple[float, list[str]]:
    """Score based on essential sections being present. Returns (0-1, missing)."""
    missing = [s for s in ESSENTIAL_SECTIONS if not sections.get(s, False)]
    present_count = sum(1 for s in ESSENTIAL_SECTIONS if sections.get(s, False))
    return present_count / len(ESSENTIAL_SECTIONS), missing


def score_skills(skills: list[str]) -> float:
    """Score based on number of detected skills (diminishing returns after 15)."""
    count = len(skills)
    if count >= 15:
        return 1.0
    return min(count / 15, 1.0)


def score_action_verbs(verbs: list[str]) -> float:
    """Score based on number of strong action verbs used."""
    count = len(verbs)
    if count >= 8:
        return 1.0
    return min(count / 8, 1.0)


def score_contact(contact: dict) -> float:
    present = sum(1 for v in contact.values() if v)
    return present / 2  # email + phone


def score_word_count(word_count: int) -> float:
    lo, hi = OPTIMAL_WORD_COUNT
    if lo <= word_count <= hi:
        return 1.0
    elif word_count < lo:
        return max(word_count / lo, 0.3)
    else:  # too long
        return max(1 - (word_count - hi) / hi, 0.5)


def find_missing_keywords(text: str, keyword_pool: list[str] = None) -> list[str]:
    """Find keywords from pool not found in resume text."""
    pool = keyword_pool or SKILLS_KEYWORDS
    text_lower = text.lower()
    return [kw for kw in pool if kw not in text_lower]


def compute_ats_score(parsed: dict) -> dict:
    """Compute comprehensive ATS score from parsed resume data."""
    section_score, missing_sections = score_sections(parsed["sections"])
    skill_score = score_skills(parsed["skills"])
    verb_score = score_action_verbs(parsed["action_verbs"])
    contact_score = score_contact(parsed["contact"])
    wc_score = score_word_count(parsed["word_count"])

    weighted = (
        section_score * WEIGHTS["sections"]
        + skill_score * WEIGHTS["skills"]
        + verb_score * WEIGHTS["action_verbs"]
        + contact_score * WEIGHTS["contact"]
        + wc_score * WEIGHTS["word_count"]
    )

    ats_score = round(weighted * 100, 1)

    # Build improvement suggestions
    suggestions = []
    if missing_sections:
        suggestions.append(f"Add missing sections: {', '.join(missing_sections)}")
    if len(parsed["action_verbs"]) < 5:
        suggestions.append("Use more strong action verbs (e.g., 'Led', 'Optimized', 'Engineered')")
    if parsed["word_count"] < 300:
        suggestions.append("Resume seems too short — expand experience descriptions")
    if not parsed["contact"].get("email"):
        suggestions.append("Contact email is missing or not detected")
    if len(parsed["skills"]) < 8:
        suggestions.append("Add more relevant technical skills to your Skills section")

    return {
        "ats_score": ats_score,
        "breakdown": {
            "sections": round(section_score * 100, 1),
            "skills": round(skill_score * 100, 1),
            "action_verbs": round(verb_score * 100, 1),
            "contact": round(contact_score * 100, 1),
            "word_count": round(wc_score * 100, 1),
        },
        "missing_sections": missing_sections,
        "missing_keywords": find_missing_keywords(parsed["raw_text"])[:20],
        "present_keywords": parsed["skills"],
        "action_verbs_found": parsed["action_verbs"],
        "suggestions": suggestions,
    }

import os
import re
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", ""))

MOCK_REWRITES = [
    {
        "original": "Worked on building web features",
        "rewrite": "Engineered and deployed 12+ responsive web features using React and TypeScript, reducing page load time by 35%",
        "improvement": "Added specifics, metrics, and strong action verb",
    },
    {
        "original": "Helped with database tasks",
        "rewrite": "Optimized PostgreSQL queries and schema design, cutting average query time by 60% across 3 high-traffic endpoints",
        "improvement": "Quantified impact and clarified technical scope",
    },
]


def _parse_bullet_points(text: str) -> list[str]:
    """Extract bullet points from resume text."""
    lines = text.split("\n")
    bullets = []
    for line in lines:
        line = line.strip()
        # Match lines starting with bullet markers or dashes
        if re.match(r"^[-•*▪◦]\s+.{20,}", line):
            bullets.append(re.sub(r"^[-•*▪◦]\s+", "", line))
        elif re.match(r"^\d+\.\s+.{20,}", line):
            bullets.append(re.sub(r"^\d+\.\s+", "", line))
    return bullets[:8]  # Limit to 8 bullets for cost efficiency


def _rewrite_with_openai(bullet: str) -> dict:
    """Use GPT to rewrite a single resume bullet point."""
    prompt = f"""You are a professional resume writer. Rewrite this resume bullet point to be more impactful, quantified, and action-oriented. Use a strong action verb. Keep it concise (1-2 sentences max).

Original: {bullet}

Return JSON with this exact format:
{{"rewrite": "...", "improvement": "brief explanation of what was improved"}}"""

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            response_format={"type": "json_object"},
        )
        import json
        result = json.loads(response.choices[0].message.content)
        return {"original": bullet, "rewrite": result.get("rewrite", ""), "improvement": result.get("improvement", "")}
    except Exception:
        return None


def get_skill_gap_recommendations(missing_skills: list[str]) -> list[dict]:
    """Generate learning path for missing skills."""
    RESOURCES = {
        "python": {"level": "Beginner–Advanced", "resource": "Python.org Official Tutorial, Automate the Boring Stuff"},
        "machine learning": {"level": "Intermediate", "resource": "fast.ai, Coursera ML Specialization"},
        "docker": {"level": "Intermediate", "resource": "Docker Official Docs, TechWorld with Nana (YouTube)"},
        "aws": {"level": "Intermediate", "resource": "AWS Skill Builder, A Cloud Guru"},
        "react": {"level": "Beginner–Intermediate", "resource": "React Official Docs, Scrimba React Course"},
        "kubernetes": {"level": "Advanced", "resource": "Kubernetes Official Docs, CKA Exam Prep"},
        "sql": {"level": "Beginner", "resource": "Mode SQL Tutorial, SQLZoo"},
        "typescript": {"level": "Beginner–Intermediate", "resource": "TypeScript Docs, Matt Pocock's TS Course"},
    }
    recommendations = []
    for skill in missing_skills[:6]:
        info = RESOURCES.get(skill.lower(), {"level": "Varies", "resource": "Search on Coursera or Udemy"})
        recommendations.append({"skill": skill, **info})
    return recommendations


def generate_suggestions(resume_text: str, missing_skills: list[str]) -> dict:
    """Generate AI rewrite suggestions and skill gap recommendations."""
    bullets = _parse_bullet_points(resume_text)
    rewrites = []

    if client.api_key and client.api_key != "your_openai_api_key_here":
        for bullet in bullets[:5]:  # Limit API calls
            result = _rewrite_with_openai(bullet)
            if result:
                rewrites.append(result)

    # Fallback to mocks if no API key or no bullets found
    if not rewrites:
        rewrites = MOCK_REWRITES

    skill_gaps = get_skill_gap_recommendations(missing_skills)

    return {
        "rewrites": rewrites,
        "skill_gaps": skill_gaps,
        "used_ai": bool(client.api_key and client.api_key != "your_openai_api_key_here"),
    }

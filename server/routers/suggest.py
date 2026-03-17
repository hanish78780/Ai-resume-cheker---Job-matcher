from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.llm import generate_suggestions

router = APIRouter()


class SuggestRequest(BaseModel):
    resume_text: str
    missing_skills: list[str] = []


@router.post("/suggestions")
async def suggestions_endpoint(body: SuggestRequest):
    if not body.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text is required.")

    result = generate_suggestions(body.resume_text, body.missing_skills)
    return result

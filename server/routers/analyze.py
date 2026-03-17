from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.scorer import compute_ats_score
from services.resume_parser import parse_resume


class AnalyzeRequest(BaseModel):
    raw_text: str
    skills: list[str] = []
    sections: dict[str, bool] = {}
    action_verbs: list[str] = []
    contact: dict = {}
    word_count: int = 0


router = APIRouter()


@router.post("/analyze")
async def analyze_endpoint(body: AnalyzeRequest):
    if not body.raw_text.strip():
        raise HTTPException(status_code=400, detail="Resume text is empty.")

    parsed = body.dict()
    result = compute_ats_score(parsed)
    return result

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.matcher import match_job

router = APIRouter()


class MatchRequest(BaseModel):
    resume_text: str
    job_description: str


@router.post("/match-job")
async def match_job_endpoint(body: MatchRequest):
    if not body.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text is required.")
    if not body.job_description.strip():
        raise HTTPException(status_code=400, detail="Job description is required.")

    result = match_job(body.resume_text, body.job_description)
    return result

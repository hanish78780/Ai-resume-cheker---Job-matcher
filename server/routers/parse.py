from fastapi import APIRouter, File, UploadFile, HTTPException
from services.resume_parser import parse_resume

router = APIRouter()


@router.post("/parse-resume")
async def parse_resume_endpoint(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    file_bytes = await file.read()
    if len(file_bytes) > 10 * 1024 * 1024:  # 10 MB limit
        raise HTTPException(status_code=400, detail="File size exceeds 10 MB limit.")

    result = parse_resume(file_bytes)

    if not result["raw_text"]:
        raise HTTPException(status_code=422, detail="Could not extract text from this PDF. It may be image-based.")

    return result

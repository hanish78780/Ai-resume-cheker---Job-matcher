import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from routers import parse, analyze, match, suggest

load_dotenv()

app = FastAPI(title="AI Resume Analyzer API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(parse.router, prefix="/api", tags=["Parse"])
app.include_router(analyze.router, prefix="/api", tags=["Analyze"])
app.include_router(match.router, prefix="/api", tags=["Match"])
app.include_router(suggest.router, prefix="/api", tags=["Suggest"])


@app.get("/health")
def health_check():
    return {"status": "ok", "version": "1.0.0"}

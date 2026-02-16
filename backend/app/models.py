from pydantic import BaseModel
from typing import Dict

class AgentResult(BaseModel):
    agent: str
    advice: str
    confidence: float

class VoteRequest(BaseModel):
    agent: str

class UploadResponse(BaseModel):
    summary: str

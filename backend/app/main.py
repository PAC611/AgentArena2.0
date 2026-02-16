from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware  # Frontend connection
from sse_starlette.sse import EventSourceResponse
import pandas as pd
import asyncio
import json
import os
from dotenv import load_dotenv

# Import custom modules
from .graph import build_graph
from .confidence import compute_confidence
from .memory import agent_memory
from .models import VoteRequest

load_dotenv()
print(f"API Key loaded: {bool(os.getenv('OPENAI_API_KEY'))}")

app = FastAPI()

# --- CORS MIDDLEWARE ---
# Lets Next.js frontend (port 3000) talk to API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

graph = build_graph()

@app.get("/")
async def root():
    return {"status": "Agent Arena API is online"}

@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)
    summary = df.describe().to_string()
    return {"summary": summary}

@app.get("/battle")
async def battle(data_summary: str):
    async def event_stream():
        initial_state = {
            "data_summary": data_summary,
            "results": {}
        }

        # Run LangGraph/Agent logic
        final_state = await graph.ainvoke(initial_state)

        for agent, advice in final_state["results"].items():
            memory = agent_memory[agent]

            confidence = compute_confidence(
                memory["success_rate"],
                memory["votes"],
                0.8
            )

            yield {
                "event": "result",
                "data": json.dumps({
                    "agent": agent,
                    "advice": advice,
                    "confidence": confidence
                })
            }
            
            # Lets graph update one by one by adding a slight delay
            await asyncio.sleep(0.5)

    return EventSourceResponse(event_stream())

@app.post("/vote")
async def vote(data: VoteRequest):
    agent_memory[data.agent]["votes"] += 1
    agent_memory[data.agent]["success_rate"] += 0.02
    return agent_memory[data.agent]
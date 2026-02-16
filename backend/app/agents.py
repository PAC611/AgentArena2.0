import os
from pathlib import Path
from dotenv import load_dotenv
from openai import AsyncOpenAI  # Changed to Async

# Explicitly load the .env file from the backend root
current_dir = Path(__file__).parent 
env_path = current_dir.parent / ".env"
load_dotenv(dotenv_path=env_path)

import certifi
os.environ['SSL_CERT_FILE'] = certifi.where()

# Initialize the ASYNC client
client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPTS = {
    "conservative": "You are a conservative financial analyst. Focus on low-risk, proven savings strategies. Avoid speculation.",
    "aggressive": "You are an aggressive financial analyst. Optimize for maximum potential savings. Bold strategies encouraged.",
    "balanced": "You are a balanced financial analyst. Weigh risk versus reward carefully. Explain trade-offs clearly."
}

async def run_agent(agent_type: str, data_summary: str):
    response = await client.chat.completions.create(
        # Default to gpt-5-mini if not specified.
        model=os.getenv("MODEL_NAME", "gpt-5-mini"),
        messages=[
            {"role": "system", "content": SYSTEM_PROMPTS[agent_type]},
            {"role": "user", "content": f"Analyze this data and give savings advice:\n{data_summary}"}
        ]
    )
    return response.choices[0].message.content
from fastapi import FastAPI;
from fastapi.middleware.cors import CORSMiddleware;
from fastapi.responses import StreamingResponse;
import requests
import json
import os
from dotenv import load_dotenv

load_dotenv()

LLM_URL = os.getenv("LLM_URL");
MODEL = os.getenv("MODEL");

if not LLM_URL:
    raise ValueError("LLM_URL not set in environment")

if not MODEL:
    raise ValueError("MODEL not set in environment")

app = FastAPI();

# Allow frontend talk to backend 
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins = origins,
    allow_credentials = True,
    allow_methods = ["*"],
    allow_headers = ["*"],
)


def streamLLm(prompt: str):
    print('inside llm', prompt);
    try:
        response = requests.post(
            LLM_URL,
            json={
                "model": MODEL,
                "prompt": f"""
                    Answer strictly in English.
                    Never include Chinese characters or translations.

                    Explain clearly:

                    {prompt}
                """,
                "stream": True
            },
            stream=True
        )
        
        for line in response.iter_lines():
            if line:
                data = json.loads(line.decode('utf-8'))
                token = data.get("response", "")
                print('token', prompt, end="");
                yield token;
    except Exception as e:
        print("ERROR:", e)
        return {"error": str(e)}

@app.get('/getResponse')
def getLLMRespone(prompt: str):
    return StreamingResponse(streamLLm(prompt), media_type="text/plain")
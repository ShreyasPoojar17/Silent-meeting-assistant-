from fastapi import FastAPI
from pydantic import BaseModel
from openai import OpenAI

app = FastAPI()

client = OpenAI(api_key="YOUR_API_KEY")

class MeetingInput(BaseModel):
    transcript: str
    client_info: str
    objective: str

@app.post("/suggest")
async def suggest(data: MeetingInput):

    prompt = f"""
    Client Info:
    {data.client_info}

    Objective:
    {data.objective}

    Transcript:
    {data.transcript}

    Give:
    1. Suggested response
    2. Objection handling
    3. Next best question

    Keep answers under 50 words.
    """

    response = client.chat.completions.create(
        model="gpt-5",
        messages=[
            {"role": "system", "content": "You are a silent meeting coach."},
            {"role": "user", "content": prompt}
        ]
    )

    return {
        "suggestion": response.choices[0].message.content
    }
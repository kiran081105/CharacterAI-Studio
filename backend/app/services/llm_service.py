from openai import AsyncOpenAI
from app.config import settings

client = AsyncOpenAI(
    api_key=settings.GROQ_API_KEY,
    base_url="https://api.groq.com/openai/v1"
)

async def generate_response(system_prompt: str, personality: str,
                            message: str, history: list | None = None) -> str:
    messages = [{
        "role": "system",
        "content": (
            f"{system_prompt}\nPersonality: {personality}\n"
            "Stay consistent with this character. Do not claim to be human."
        )
    }]
    for item in (history or [])[-12:]:
        if item.get("role") in ("user", "assistant") and isinstance(item.get("content"), str):
            messages.append({"role": item["role"], "content": item["content"]})
    messages.append({"role": "user", "content": message})
    result = await client.chat.completions.create(
        model=settings.GROQ_MODEL, messages=messages,
        temperature=0.7, max_tokens=500
    )
    return result.choices[0].message.content or ""

# CharacterAI Studio

A starter full-stack AI character authoring and chat platform.

## Included in this MVP
- Create and list AI characters with personality and system instructions.
- Persist character definitions in SQLite.
- Chat with a selected character using Groq's OpenAI-compatible API.
- React + TypeScript authoring dashboard and chat interface.

## Not included yet
Real-time token streaming, persistent conversation records, authentication, speech-to-text,
text-to-speech, and live video/avatar rendering are planned extensions. The current chat
endpoint returns a completed response rather than streaming tokens.

## Requirements
- Python 3.10+
- Node.js 18+
- Groq API key

## Run backend (Windows PowerShell)
```powershell
cd backend
python -m venv venv
venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
# Edit .env and add your GROQ_API_KEY
uvicorn app.main:app --reload
```
API docs: http://localhost:8000/docs

## Run frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## Suggested development roadmap
1. Add conversation/session tables and persist chat messages.
2. Add WebSocket token streaming and cancellation.
3. Add browser microphone capture plus speech-to-text/text-to-speech.
4. Add WebRTC room signaling and integrate a licensed avatar/video provider.
5. Add authentication, rate limiting, moderation, tests, and deployment.

## Security notes
- Never commit `.env` or API keys.
- Restrict CORS to your deployed frontend origin.
- Add authentication and per-user authorization before exposing this app publicly.
- Treat user prompts and character instructions as untrusted input; add moderation and limits.

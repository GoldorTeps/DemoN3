# ZeroCog CRM Demo

Salesforce-style CRM demo showcasing ZeroCog's privacy-first AI analysis.

## Structure

```
DemoN3/
├── frontend/   # React app → deploy to Vercel
└── backend/    # FastAPI app → deploy to Railway
```

## Local Development

### Backend
```bash
cd backend
pip install -r requirements.txt
OPENAI_API_KEY=sk-... uvicorn main:app --reload
# → http://localhost:8000
```

### Frontend
```bash
cd frontend
npm install
# .env.local already points to http://localhost:8000
npm start
# → http://localhost:3000
```

## Deployment

### Backend → Railway

1. Create new Railway project from the `backend/` folder
2. Add environment variable: `OPENAI_API_KEY=sk-...`
3. Railway auto-detects `railway.toml` and runs `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Note your Railway URL (e.g. `https://zerocog-demo.up.railway.app`)

### Frontend → Vercel

1. Import the `frontend/` folder in Vercel
2. Add environment variable: `REACT_APP_API_URL=https://your-railway-url.up.railway.app`
3. Build command: `npm run build` | Output: `build`
4. Deploy

## How it works

1. User sees **Grupo Martínez S.L.** account with messy, scattered notes and emails
2. Clicking **Activar ZeroCog** opens a slide-in panel
3. The frontend sends the client data to the FastAPI backend
4. The backend **anonymizes** all PII (names → Persona_X, companies → Org_X, amounts → €XX.XXX) before calling OpenAI
5. GPT-4o-mini analyzes the anonymized context and returns structured JSON
6. The panel displays: summary, blockers, what worked, next step, urgency, close probability
7. The privacy badge confirms: **"Datos procesados por ZeroCog · Sin exposición de información sensible"**

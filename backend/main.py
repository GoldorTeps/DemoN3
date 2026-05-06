import os
import re
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_openai_client():
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        raise ValueError("OPENAI_API_KEY no configurada")
    return OpenAI(api_key=key)


class AnalyzeRequest(BaseModel):
    client_data: dict


REPLACEMENTS = {
    "Grupo Martínez S.L.": "Org_1",
    "Grupo Martinez S.L.": "Org_1",
    "Grupo Martínez": "Org_1",
    "Martínez": "Persona_1",
    "Martinez": "Persona_1",
    "Carlos Ruiz": "Persona_2",
    "Laura Sánchez": "Persona_3",
    "Laura Sanchez": "Persona_3",
    "Andrei Popescu": "Persona_4",
    "Miguel Torres": "Persona_5",
    "TechSolutions Madrid": "Org_2",
    "Acuerdos Industriales": "Org_3",
    "50.000€": "€XX.XXX",
    "50000": "XXXXX",
    "45.000€": "€XX.XXX",
    "goldorteps@gmail.com": "email_redacted@org.com",
}


def anonymize(text: str) -> str:
    for original, replacement in REPLACEMENTS.items():
        text = text.replace(original, replacement)
    text = re.sub(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', '[email_redacted]', text)
    return text


def anonymize_dict(data: dict) -> str:
    import json
    raw = json.dumps(data, ensure_ascii=False)
    return anonymize(raw)


SYSTEM_PROMPT = """Eres un asistente de CRM experto en análisis de cuentas B2B.
Recibes datos anonimizados de un cliente (nombres reemplazados por Persona_X, Org_X, etc.).
Tu análisis debe ser claro, accionable y estructurado. Responde en español.
IMPORTANTE: Nunca menciones que los datos están anonimizados ni los placeholders en tu respuesta.
Escribe como si tuvieras contexto real del cliente."""

USER_PROMPT_TEMPLATE = """Analiza este expediente de cliente y devuelve exactamente este JSON:
{{
  "resumen": "2-3 frases sobre el estado actual de la cuenta",
  "bloqueos": ["lista de factores que frenaron el avance"],
  "lo_que_funciono": ["lista de acciones o aspectos positivos"],
  "siguiente_paso": "recomendación concreta e inmediata",
  "urgencia": "alta | media | baja",
  "probabilidad_cierre": "porcentaje estimado de cierre en los próximos 30 días"
}}

Datos del cliente:
{data}"""


@app.post("/analyze")
async def analyze(request: AnalyzeRequest):
    anon_data = anonymize_dict(request.client_data)

    client = get_openai_client()
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": USER_PROMPT_TEMPLATE.format(data=anon_data)},
        ],
        response_format={"type": "json_object"},
        temperature=0.4,
    )

    import json
    result = json.loads(response.choices[0].message.content)
    return result


@app.get("/health")
async def health():
    return {"status": "ok"}

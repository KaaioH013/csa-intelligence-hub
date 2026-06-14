"""SDR Agent — Generates communication messages."""

import json
from typing import Dict, Any
from .base import BaseAgent


class SDRAgent(BaseAgent):
    """Generates WhatsApp, LinkedIn, and Email messages for outreach."""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        name = data.get("name", "")
        segment = data.get("segment", "")
        argument = data.get("main_argument", "")
        pain = data.get("pain_to_explore", "")
        contact_name = data.get("contact_name", "")
        contact_role = data.get("contact_role", "")

        if self.has_ai:
            prompt = f"""Generate outreach messages in Brazilian Portuguese for:
Company: {name}
Segment: {segment}
Contact: {contact_name} ({contact_role})
Key argument: {argument}
Pain to explore: {pain}

Return ONLY valid JSON (no markdown, no ```):
{{
  "whatsapp": "string — casual WhatsApp message, 2-3 sentences, warm but professional, em português",
  "linkedin": "string — LinkedIn connection request, 1-2 sentences, professional, em português",
  "email": "string — full email with Assunto: on the first line, then blank line, then body. Do NOT return email as an object."
}}

CRITICAL: all three fields must be plain strings, not objects. Email must be a single string with subject and body separated by newlines."""
            result = self.call_gemini(prompt)
            if result:
                try:
                    parsed = json.loads(result)
                    # Normalize email field — Gemini sometimes returns it as {subject, body}
                    email = parsed.get("email", "")
                    if isinstance(email, dict):
                        subject = email.get("subject", "")
                        body = email.get("body", "")
                        parsed["email"] = f"Assunto: {subject}\n\n{body}"
                    return parsed
                except json.JSONDecodeError:
                    pass

        return self._fallback(name, contact_name, segment)

    def _fallback(self, name: str, contact_name: str, segment: str) -> Dict[str, Any]:
        greeting = f"Olá {contact_name}" if contact_name else "Olá"
        return {
            "whatsapp": f"{greeting}! Sou da CSA Inteligência Operacional. Vi que a {name} está crescendo e achei que poderíamos conversar sobre como otimizar sua operação. Teria 5 minutos essa semana?",
            "linkedin": f"{greeting}, vi seu perfil e o trabalho na {name}. Gostaria de conectar e trocar ideias sobre eficiência operacional no setor de {segment}.",
            "email": f"Assunto: Eficiência Operacional — {name}\n\n{greeting},\n\nAcompanho o trabalho da {name} no setor de {segment} e identifiquei oportunidades de ganho operacional que podem ser relevantes para vocês.\n\nTeria disponibilidade para uma conversa rápida essa semana?\n\nAtenciosamente,\nCSA Inteligência Operacional"
        }

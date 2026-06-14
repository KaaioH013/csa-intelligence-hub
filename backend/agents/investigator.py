"""Investigator Agent — Analyzes a company's website to understand its business."""

import json
from typing import Dict, Any
from .base import BaseAgent


class Investigator(BaseAgent):
    """Analyzes a company: description, size, market, segment, complexity."""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        website = data.get("website", "")
        name = data.get("name", "")
        segment = data.get("segment", "")

        if self.has_ai and website:
            prompt = f"""Analyze the company "{name}" (segment: {segment}) at website {website}.
Return a JSON object with these fields:
- summary: 2-3 sentence description of what the company does
- estimated_size: one of "Micro", "Pequeno", "Pequeno-Médio", "Médio", "Médio-Grande", "Grande"
- complexity: one of "Muito Baixa", "Baixa", "Média", "Alta", "Muito Alta"
- likely_pains: array of 2-4 operational pain points this company likely faces
- opportunities: array of 2-3 project opportunities that would help this company

Respond in Portuguese. Only return the JSON, no other text."""
            result = self.call_gemini(prompt)
            if result:
                try:
                    return json.loads(result)
                except json.JSONDecodeError:
                    pass

        return self._fallback(name, segment)

    def _fallback(self, name: str, segment: str) -> Dict[str, Any]:
        size_map = {
            "Indústria": ("Grande", "Alta"),
            "Distribuidor": ("Médio-Grande", "Alta"),
            "Transportadora": ("Médio", "Média"),
            "Atacadista": ("Médio-Grande", "Média"),
            "Tecnologia B2B": ("Pequeno-Médio", "Baixa"),
            "Serviços B2B": ("Pequeno-Médio", "Baixa"),
            "Comércio": ("Médio", "Baixa"),
        }
        size, complexity = size_map.get(segment, ("Pequeno", "Baixa"))

        return {
            "summary": f"{name} é uma empresa do segmento {segment}, com operações no Brasil.",
            "estimated_size": size,
            "complexity": complexity,
            "likely_pains": [
                "Processos operacionais manuais",
                "Falta de integração entre sistemas",
                "Dificuldade em gerar relatórios gerenciais"
            ],
            "opportunities": [
                "Automação de processos operacionais",
                "Dashboard de indicadores em tempo real"
            ]
        }

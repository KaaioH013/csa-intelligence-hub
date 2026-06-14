"""Why Now Engine — Determines purchase timing."""

import json
from typing import Dict, Any
from .base import BaseAgent


class WhyNowEngine(BaseAgent):
    """Analyzes purchase timing: hirings, expansions, growth signals."""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        name = data.get("name", "")
        analysis = data.get("analysis_summary", "")
        complexity = data.get("complexity", "")
        opportunities = data.get("opportunities", [])

        if self.has_ai:
            prompt = f"""Company: {name}
Analysis: {analysis}
Complexity: {complexity}
Opportunities detected: {opportunities}

Return a JSON object:
- why_now_score: 0-100 indicating how urgent the need is
- signals: array of signals that indicate urgency
- recommendation: "Abordar imediatamente", "Abordar em breve", "Monitorar", "Não prioritário"

Respond in Portuguese. Only return JSON."""
            result = self.call_gemini(prompt)
            if result:
                try:
                    return json.loads(result)
                except json.JSONDecodeError:
                    pass

        return self._fallback(complexity, opportunities)

    def _fallback(self, complexity: str, opportunities: list) -> Dict[str, Any]:
        complexity_map = {"Muito Alta": 85, "Alta": 70, "Média": 50, "Baixa": 30, "Muito Baixa": 15}
        base = complexity_map.get(complexity, 40)
        base += len(opportunities) * 5
        score = min(base, 100)

        if score >= 70:
            rec = "Abordar imediatamente"
        elif score >= 50:
            rec = "Abordar em breve"
        elif score >= 30:
            rec = "Monitorar"
        else:
            rec = "Não prioritário"

        return {
            "why_now_score": score,
            "signals": ["Complexidade operacional", "Oportunidades de melhoria identificadas"],
            "recommendation": rec
        }

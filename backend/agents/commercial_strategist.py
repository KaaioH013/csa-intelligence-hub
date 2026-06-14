"""Commercial Strategist — Defines approach strategy."""

import json
from typing import Dict, Any
from .base import BaseAgent


class CommercialStrategist(BaseAgent):
    """Defines: should we approach? Which argument? Which pain? Which project?"""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        name = data.get("name", "")
        segment = data.get("segment", "")
        pains = data.get("likely_pains", [])
        opportunities = data.get("opportunities", [])
        classification = data.get("classification", "")

        if self.has_ai:
            prompt = f"""Company: {name}
Segment: {segment}
Pains: {pains}
Opportunities: {opportunities}
Classification: {classification}

Return a JSON object:
- should_approach: boolean
- main_argument: the key argument to use in the approach
- pain_to_explore: which operational pain to focus on
- project_suggestion: what project to suggest
- expected_roi: qualitative ROI estimate ("Curto prazo", "Médio prazo", "Longo prazo")

Respond in Portuguese. Only return JSON."""
            result = self.call_gemini(prompt)
            if result:
                try:
                    return json.loads(result)
                except json.JSONDecodeError:
                    pass

        return self._fallback(name, classification, pains, opportunities)

    def _fallback(self, name: str, classification: str, pains: list, opportunities: list) -> Dict[str, Any]:
        should_approach = classification in ("A+", "A", "B")
        main_pain = pains[0] if pains else "Processos operacionais manuais"
        project = opportunities[0] if opportunities else "Automação de processos"

        return {
            "should_approach": should_approach,
            "main_argument": f"A {name} pode ganhar eficiência operacional significativa com nossas soluções.",
            "pain_to_explore": main_pain,
            "project_suggestion": project,
            "expected_roi": "Médio prazo"
        }

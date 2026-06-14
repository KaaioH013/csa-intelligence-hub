"""Evidence Engine — Extracts objective evidences about a company."""

import json
from typing import Dict, Any, List
from .base import BaseAgent


class EvidenceEngine(BaseAgent):
    """Extracts structured evidence list from company analysis."""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        website = data.get("website", "")
        name = data.get("name", "")
        analysis = data.get("analysis_summary", "")
        segment = data.get("segment", "")

        if self.has_ai and (website or analysis):
            prompt = f"""Based on this company info:
Name: {name}
Website: {website}
Segment: {segment}
Analysis: {analysis}

Return a JSON array of evidence objects. Each object has:
- evidence_type: one of "production", "stock", "logistics", "commercial", "branches", "export", "representatives", "erp", "crm", "website"
- source: where the evidence was found
- confidence: 0.0 to 1.0

Only include evidences you can reasonably infer. Respond in Portuguese.
Only return the JSON array, no other text."""
            result = self.call_gemini(prompt)
            if result:
                try:
                    parsed = json.loads(result)
                    return {"evidences": parsed}
                except json.JSONDecodeError:
                    pass

        return {"evidences": self._fallback(segment)}

    def _fallback(self, segment: str) -> List[Dict[str, Any]]:
        defaults = {
            "Indústria": [
                {"evidence_type": "production", "source": "website", "confidence": 0.7},
                {"evidence_type": "stock", "source": "website", "confidence": 0.65},
                {"evidence_type": "logistics", "source": "website", "confidence": 0.6},
            ],
            "Distribuidor": [
                {"evidence_type": "stock", "source": "website", "confidence": 0.7},
                {"evidence_type": "logistics", "source": "website", "confidence": 0.7},
                {"evidence_type": "commercial", "source": "website", "confidence": 0.6},
            ],
            "Transportadora": [
                {"evidence_type": "logistics", "source": "website", "confidence": 0.8},
                {"evidence_type": "branches", "source": "website", "confidence": 0.5},
            ],
            "Comércio": [
                {"evidence_type": "commercial", "source": "website", "confidence": 0.6},
                {"evidence_type": "stock", "source": "website", "confidence": 0.5},
            ],
        }
        return defaults.get(segment, [
            {"evidence_type": "website", "source": "website", "confidence": 0.5}
        ])

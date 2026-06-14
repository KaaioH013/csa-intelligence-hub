"""
Score Engine — Deterministic scoring (no AI).
Calculates: Complexity, Pain, Digital Maturity, Financial Potential, Urgency.
Then computes: Fit Score, ICP Score, Ranking Score, Classification.
"""

import json
from typing import Dict, Any, List

ICP_TABLE = {
    "Indústria": 100,
    "Distribuidor": 95,
    "Transportadora": 85,
    "Atacadista": 80,
    "Tecnologia B2B": 75,
    "Serviços B2B": 60,
    "Comércio": 40,
    "MEI": 10,
}

EVIDENCE_WEIGHTS = {
    "production": 0.25,
    "stock": 0.20,
    "logistics": 0.20,
    "commercial": 0.10,
    "branches": 0.10,
    "export": 0.10,
    "representatives": 0.05,
}

SIZE_SCORES = {
    "Grande": 100,
    "Médio-Grande": 85,
    "Médio": 65,
    "Pequeno-Médio": 45,
    "Pequeno": 25,
    "Micro": 10,
}

COMPLEXITY_LEVELS = {
    "Muito Alta": 100,
    "Alta": 80,
    "Média": 55,
    "Baixa": 30,
    "Muito Baixa": 10,
}


class ScoreEngine:
    """Deterministic scoring engine. No AI involved."""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        segment = data.get("segment", "")
        evidences = data.get("evidences", [])
        analysis = data.get("analysis", {})

        complexity_score = self._calc_complexity(evidences)
        pain_score = self._calc_pain(evidences, analysis)
        digital_score = self._calc_digital_maturity(evidences)
        financial_score = self._calc_financial(analysis)
        urgency_score = self._calc_urgency(analysis)

        fit_score = self._calc_fit(
            complexity_score, pain_score, digital_score, financial_score, urgency_score
        )
        icp_score = self._calc_icp(segment)
        ranking_score = self._calc_ranking(fit_score, icp_score)
        classification = self._classify(ranking_score)

        return {
            "complexity_score": round(complexity_score, 1),
            "pain_score": round(pain_score, 1),
            "digital_score": round(digital_score, 1),
            "financial_score": round(financial_score, 1),
            "urgency_score": round(urgency_score, 1),
            "fit_score": round(fit_score, 1),
            "icp_score": round(icp_score, 1),
            "ranking_score": round(ranking_score, 1),
            "classification": classification,
        }

    def _calc_complexity(self, evidences: List[Dict]) -> float:
        if not evidences:
            return 0.0
        total = 0.0
        for ev in evidences:
            ev_type = ev.get("evidence_type", "")
            confidence = ev.get("confidence", 0.5)
            weight = EVIDENCE_WEIGHTS.get(ev_type, 0.05)
            total += weight * confidence * 100
        return min(total, 100.0)

    def _calc_pain(self, evidences: List[Dict], analysis: Dict) -> float:
        base = 30.0
        pain_indicators = analysis.get("likely_pains", [])
        if isinstance(pain_indicators, str):
            try:
                pain_indicators = json.loads(pain_indicators)
            except (json.JSONDecodeError, TypeError):
                pain_indicators = [pain_indicators] if pain_indicators else []

        base += len(pain_indicators) * 12

        has_stock = any(e.get("evidence_type") == "stock" for e in evidences)
        has_logistics = any(e.get("evidence_type") == "logistics" for e in evidences)
        if has_stock and has_logistics:
            base += 10
        if has_stock and not has_logistics:
            base += 15

        return min(base, 100.0)

    def _calc_digital_maturity(self, evidences: List[Dict]) -> float:
        base = 50.0
        digital_evidences = [e for e in evidences if e.get("evidence_type") in ("website", "crm", "erp")]
        if digital_evidences:
            avg_confidence = sum(e.get("confidence", 0.5) for e in digital_evidences) / len(digital_evidences)
            base = 30 + avg_confidence * 70
        return min(base, 100.0)

    def _calc_financial(self, analysis: Dict) -> float:
        size = analysis.get("estimated_size", "Pequeno")
        return SIZE_SCORES.get(size, 40)

    def _calc_urgency(self, analysis: Dict) -> float:
        base = 40.0
        opportunities = analysis.get("opportunities", [])
        if isinstance(opportunities, str):
            try:
                opportunities = json.loads(opportunities)
            except (json.JSONDecodeError, TypeError):
                opportunities = [opportunities] if opportunities else []
        base += len(opportunities) * 10

        complexity = analysis.get("complexity", "Média")
        if complexity in ("Alta", "Muito Alta"):
            base += 15

        return min(base, 100.0)

    def _calc_fit(self, c: float, p: float, d: float, f: float, u: float) -> float:
        return (c * 0.30 + p * 0.35 + d * 0.10 + f * 0.15 + u * 0.10)

    def _calc_icp(self, segment: str) -> float:
        return float(ICP_TABLE.get(segment, 30))

    def _calc_ranking(self, fit_score: float, icp_score: float) -> float:
        return fit_score * 0.7 + icp_score * 0.3

    def _classify(self, ranking: float) -> str:
        if ranking >= 90:
            return "A+"
        elif ranking >= 75:
            return "A"
        elif ranking >= 60:
            return "B"
        elif ranking >= 40:
            return "C"
        return "D"

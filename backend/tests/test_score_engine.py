import pytest
from agents.score_engine import ScoreEngine


def test_score_engine_full_data():
    engine = ScoreEngine()
    result = engine.run({
        "segment": "Indústria",
        "evidences": [
            {"evidence_type": "production", "confidence": 0.9},
            {"evidence_type": "stock", "confidence": 0.8},
            {"evidence_type": "logistics", "confidence": 0.7},
            {"evidence_type": "branches", "confidence": 0.6},
            {"evidence_type": "export", "confidence": 0.5},
        ],
        "analysis": {
            "estimated_size": "Médio-Grande",
            "complexity": "Alta",
            "likely_pains": ["crescimento rápido", "sistemas dispersos", "estoque manual"],
            "opportunities": ["ERP integrado", "WMS"],
        }
    })
    assert 0 <= result["complexity_score"] <= 100
    assert 0 <= result["pain_score"] <= 100
    assert 0 <= result["digital_score"] <= 100
    assert 0 <= result["financial_score"] <= 100
    assert 0 <= result["urgency_score"] <= 100
    assert 0 <= result["fit_score"] <= 100
    assert result["icp_score"] == 100
    assert 0 <= result["ranking_score"] <= 100
    assert result["classification"] in ["A+", "A", "B", "C", "D"]


def test_score_engine_mei_minimum():
    engine = ScoreEngine()
    result = engine.run({
        "segment": "MEI",
        "evidences": [],
        "analysis": {},
    })
    assert result["icp_score"] == 10
    assert result["classification"] == "D"
    assert result["fit_score"] <= 30


def test_score_engine_transportadora():
    engine = ScoreEngine()
    result = engine.run({
        "segment": "Transportadora",
        "evidences": [
            {"evidence_type": "logistics", "confidence": 0.95},
            {"evidence_type": "branches", "confidence": 0.7},
        ],
        "analysis": {
            "estimated_size": "Médio",
            "complexity": "Média",
            "likely_pains": ["rotas manuais"],
            "opportunities": ["otimização de rotas"],
        }
    })
    assert result["icp_score"] == 85
    assert "logistics" not in result

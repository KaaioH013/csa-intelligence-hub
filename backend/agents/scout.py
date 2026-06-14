"""Scout Agent — Finds companies via Google Maps (with fallback)."""

import os
import json
import httpx
from typing import Dict, Any, List
from .base import BaseAgent


class Scout(BaseAgent):
    """Finds companies by city + segment using Google Maps Places API."""

    def run(self, data: Dict[str, Any]) -> Dict[str, Any]:
        city = data.get("city", "")
        segment = data.get("segment", "")

        api_key = os.getenv("GOOGLE_MAPS_API_KEY")
        if api_key:
            result = self._search_google_maps(city, segment, api_key)
            if result and len(result) > 0:
                return {"companies": result}

        return {"companies": self._fallback(city, segment)}

    def _search_google_maps(self, city: str, segment: str, api_key: str) -> List[Dict[str, Any]]:
        query = f"{segment} em {city}"
        url = "https://maps.googleapis.com/maps/api/place/textsearch/json"
        params = {"query": query, "key": api_key, "language": "pt-BR"}

        try:
            with httpx.Client(timeout=10) as client:
                response = client.get(url, params=params)
                data = response.json()

                if data.get("status") != "OK":
                    return []

                companies = []
                for place in data.get("results", [])[:10]:
                    companies.append({
                        "name": place.get("name", ""),
                        "address": place.get("formatted_address", ""),
                        "place_id": place.get("place_id", ""),
                        "rating": place.get("rating"),
                        "types": place.get("types", []),
                    })
                return companies
        except Exception as e:
            print(f"[Scout] Google Maps error: {e}")
            return []

    def _fallback(self, city: str, segment: str) -> List[Dict[str, Any]]:
        return [
            {
                "name": f"{segment} Exemplo {city} Ltda",
                "address": f"Centro, {city}",
                "place_id": "",
                "note": "Dados de fallback — configure GOOGLE_MAPS_API_KEY para busca real"
            },
            {
                "name": f"Grupo {segment} {city} S.A.",
                "address": f"Zona Industrial, {city}",
                "place_id": "",
                "note": "Dados de fallback — configure GOOGLE_MAPS_API_KEY para busca real"
            },
        ]

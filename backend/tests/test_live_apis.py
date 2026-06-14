"""Test with real APIs — Gemini 2.5 Flash + Google Maps"""
import httpx, json

client = httpx.Client(timeout=60, base_url="http://localhost:8000")

print("=== CSA Hub — Live API Test ===")
print()

# 1. Scout with real Google Maps
print("[1] Scout: searching real companies in Campinas...")
r = client.post("/api/scout", json={"city": "Campinas", "segment": "Indústria"})
scout = r.json()
print(f"    Found: {scout['companies_found']} companies")
# Get the newly found companies
r = client.get("/api/companies")
companies = r.json()
new_discovered = [c for c in companies if c["status"] == "DISCOVERED"]
# Pick the first unscored one for analysis
if new_discovered:
    target = new_discovered[-1]  # last one added
    print(f"    Will analyze: {target['name']} (id={target['id']})")
else:
    target = [c for c in companies if not c.get("classification")][0]

print()

# 2. Analyze with real Gemini 2.5 Flash
print(f"[2] Analyzing {target['name']} with Gemini 2.5 Flash...")
r = client.post(f"/api/companies/{target['id']}/analyze")
result = r.json()
print(f"    Status: {result['status']}")
print(f"    Analysis: {result['analysis']['summary'][:100]}...")
print(f"    Complexity: {result['analysis']['complexity']}")
print(f"    Pains: {result['analysis']['likely_pains']}")
print(f"    Opportunities: {result['analysis']['opportunities']}")
print(f"    Evidences found: {len(result['evidences']['evidences'])}")
print(f"    Scores: Fit={result['scores']['fit_score']} ICP={result['scores']['icp_score']} Ranking={result['scores']['ranking_score']} Class={result['scores']['classification']}")
print(f"    Why Now: {result['why_now']['why_now_score']} — {result['why_now']['recommendation']}")
print(f"    Strategy: approach={result['strategy']['should_approach']} pain='{result['strategy']['pain_to_explore'][:50]}...'")

print()

# 3. Generate messages with Gemini
print(f"[3] Generating SDR messages with Gemini 2.5 Flash...")
r = client.post(f"/api/companies/{target['id']}/messages")
msgs = r.json()
print(f"    WhatsApp: {msgs['whatsapp'][:80]}...")
print(f"    LinkedIn: {msgs['linkedin'][:80]}...")
print(f"    Email (subject): {msgs['email'].split(chr(10))[0]}")

print()
print("=== ALL LIVE API TESTS PASSED ===")
